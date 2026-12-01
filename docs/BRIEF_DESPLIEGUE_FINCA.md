# Brief de despliegue — portfolio en el servidor "finca" (Opus, orquestador)

Decisiones tomadas. Sonnet implementa sin cambiarlas. Idioma de docs y comentarios: español.
**Los commits van sin líneas de coautoría ni menciones a Claude.**

## Contexto (del repo de Cafetección, solo como referencia, NO tocarlo)
- `finca` es un portátil con Ubuntu Server 26.04 (2 núcleos, 12 GB), Docker y systemd. Sin puertos abiertos; SSH solo por Tailscale.
- Cafetección se publica con un Cloudflare Tunnel (`cloudflared` en contenedor, token en un `.env` de secretos) y se actualiza solo: un timer systemd cada 5 min hace `docker pull` de `ghcr.io/...:latest`, fija el digest en `/srv/<app>/.env`, `docker compose up -d --wait` y vuelve al digest anterior si la nueva no queda sana.
- Datos en `/srv` (ext4, `nodev,nosuid`). Hay espacio LVM sin asignar en el grupo `ubuntu-vg`.

## Decisiones
1. **Aislamiento total de Cafetección:** túnel de Cloudflare **propio** (`portfolio`), su propio `cloudflared`, proyecto Compose aparte en `/srv/portfolio` (`name: portfolio`), redes propias. Nada compartido con `/srv/cafeteccion` ni con sus redes.
2. **Imagen:** Next.js `output: "standalone"`, Dockerfile multi-etapa sobre `node:22-alpine` (deps → build → runner). Runner: usuario sin root (uid 10001), solo `.next/standalone`, `.next/static`, `public`; `NODE_ENV=production`, `NEXT_TELEMETRY_DISABLED=1`, `PORT=3000`, `HOSTNAME=0.0.0.0`. `HEALTHCHECK` con `node -e` contra `/api/healthz`. `.dockerignore` estricto (sin `.git`, `node_modules`, `.next`, `.env*`, `docs`, `.data`).
3. **Endpoint nuevo `GET /api/healthz`** → `{ ok: true }`, sin datos, `cache-control: no-store`.
4. **Publicación:** workflow `.github/workflows/imagen.yml`: en push a `main` (y `workflow_dispatch`), solo tras pasar lint/typecheck/build (usar `needs` reutilizando el job de CI o `workflow_run` del workflow CI con conclusión success). `docker/setup-buildx-action`, `docker/login-action` con `GITHUB_TOKEN` (permisos `packages: write`, `contents: read`), `docker/metadata-action`, `docker/build-push-action` → `ghcr.io/misterretr0/portfolio-revista-aurea:latest` y `:sha-<corto>`, solo `linux/amd64`, cache `type=gha`, `provenance: true`, `sbom: true`. Usar las últimas versiones mayores de cada action (comprobar con `gh api repos/<owner>/<action>/releases/latest`).
   El paquete se dejará **público** (repo público) → el servidor no necesita token de ghcr.
5. **Compose del servidor** (`deploy/finca/docker-compose.yml`):
   - `portfolio`: `image: ${PORTFOLIO_IMAGE:-ghcr.io/misterretr0/portfolio-revista-aurea:latest}`, `env_file: config/portfolio.env`, `read_only: true`, `tmpfs: /tmp:size=64m,noexec,nosuid,nodev` y `/app/.next/cache:size=64m,noexec,nosuid,nodev` (si hace falta), `user: "10001:10001"`, `cap_drop: [ALL]`, `security_opt: [no-new-privileges:true]`, `cpus: 0.5`, `mem_limit: 384m`, `pids_limit: 128`, logs json-file 10m×3, `restart: unless-stopped`, healthcheck. **Sin `ports:`** (nada publicado en el host). Redes: solo `borde` (interna con cloudflared) y `salida` (para que el servidor consulte Open-Meteo).
   - `cloudflared`: `cloudflare/cloudflared` (fijar versión por etiqueta, no `latest`), `command: tunnel --no-autoupdate run`, `env_file: config/cloudflared.secretos.env` (`TUNNEL_TOKEN=`), `read_only`, `cap_drop: ALL`, `no-new-privileges`, `cpus: 0.25`, `mem_limit: 128m`, `pids_limit: 64`, `depends_on: portfolio (service_healthy)`, red `borde` con IP fija y red de salida.
   - Redes: `borde` (`internal: true`, subred `172.31.251.0/24`, distinta de la de Cafetección `172.31.250.0/24`), `salida` (bridge normal). En la UI de Cloudflare el servicio del túnel apunta a `http://portfolio:3000`.
   - Volumen de datos: **ninguno por ahora** (telemetría en memoria). Documentar el volumen opcional (ver 8).
6. **Actualización automática:** `deploy/finca/scripts/portfolio-actualizar` (bash, `set -euo pipefail`, `flock`, `logger -t portfolio-actualizar`) con el mismo patrón que Cafetección: pull `:latest` → digest → si cambia, fijar `PORTFOLIO_IMAGE=<repo>@sha256:…` en `/srv/portfolio/.env` → `docker compose up -d --wait --wait-timeout 120 portfolio` → si falla, volver al digest anterior. `docker image prune -f` al final (solo dangling). Unidades `deploy/finca/systemd/portfolio.service` (oneshot `RemainAfterExit`, `docker compose up -d` en `/srv/portfolio`), `portfolio-actualizar.service` y `.timer` (cada 5 min, `RandomizedDelaySec=60`, escalonado con el de Cafetección: `OnBootSec=7min`).
7. **Cabeceras de Cloudflare en el código:**
   - `src/app/api/mood/route.ts`: leer primero `cf-iplatitude` / `cf-iplongitude` / `cf-ipcity` (Cloudflare las añade con la *Managed Transform* "Add visitor location headers"), después las `x-vercel-ip-*`. Extraer a `src/lib/geo-headers.ts` con tests mentales simples; mismo redondeo a 2 decimales.
   - `src/lib/hash.ts`: IP del cliente = `cf-connecting-ip` si existe; si no, el comportamiento actual. Solo se confía en esa cabecera porque el único camino al contenedor es cloudflared (documentarlo).
8. **Volumen opcional (documentar, no aplicar):** LV `portfolio-data` de 5 GB en `ubuntu-vg`, ext4, montado en `/srv/portfolio/data` con `nodev,nosuid,noexec,noatime`, dueño 10001; comandos exactos (`lvcreate -L 5G -n portfolio-data ubuntu-vg`, `mkfs.ext4`, entrada en `/etc/fstab` por UUID, `mount -a`) y cómo montarlo en el compose. Aviso: el servidor hoy va sin cifrado de disco (según su README).
9. **Guía para Camilo** `deploy/finca/README.md` (en español, comandos uno por bloque, PowerShell para el PC y bash para el servidor), en este orden:
   1. Hacer público el paquete en ghcr (GitHub → Packages → portfolio-revista-aurea → Package settings → Change visibility).
   2. Cloudflare: Zero Trust → Networks → Tunnels → Create tunnel `portfolio` (Cloudflared) → copiar el token (no pegarlo en ningún chat ni archivo del repo).
   3. Ruta pública: `camilojimenez.dev` → `http://portfolio:3000`; repetir con `www`. Borrar los registros A/AAAA/CNAME previos del apex si los hay.
   4. Redirect Rule `www.camilojimenez.dev/*` → `https://camilojimenez.dev/${1}` 301 (o regla de plantilla "Redirect from WWW to root").
   5. Rules → Transform Rules → Managed Transforms → activar "Add visitor location headers".
   6. SSL/TLS → modo Full; activar "Always Use HTTPS".
   7. Copiar `deploy/finca` al servidor por Tailscale (`scp -r` con el nombre `finca`), crear `/srv/portfolio/{config}` con permisos 700, escribir `config/cloudflared.secretos.env` (600) y `config/portfolio.env` (600: `SITE_URL`, `TELEMETRY_SALT` generado con `openssl rand -hex 32`, `SUMMARY_TOKEN` igual), instalar scripts en `/usr/local/sbin/`, unidades en `/etc/systemd/system/`, `systemctl daemon-reload && systemctl enable --now portfolio.service portfolio-actualizar.timer`.
   8. Comprobaciones: `docker compose ps`, `curl -fsS https://camilojimenez.dev/api/healthz`, `journalctl -t portfolio-actualizar`, `docker stats --no-stream` y prueba de aislamiento (`docker exec` desde el portfolio no resuelve `app` ni `db` de Cafetección).
   9. Vuelta atrás manual y cómo apagarlo sin afectar a Cafetección.
   Y opcional: Redirect Rule en la zona `chapole.com` para `camilo.chapole.com` → `https://camilojimenez.dev`.
10. Actualizar `README.md` (sección Despliegue: finca como principal, Vercel como alternativa) y `docs/ARQUITECTURA.md`. En `docs/GUIA_LINKEDIN_GITHUB_DOMINIO.md` sección 1, sustituir los pasos de Vercel por un enlace a `deploy/finca/README.md` (mantener una línea "alternativa: Vercel").

## Verificación exigida
- `npm run lint`, `npm run typecheck`, `npm run build` limpios; `.next/standalone/server.js` existe.
- Arrancar `node .next/standalone/server.js` (copiando `static` y `public` como en el Dockerfile) en un puerto libre, `curl /api/healthz` y `/api/mood` con cabeceras `cf-iplatitude: 4.81`, `cf-iplongitude: -75.69` → `source: "weather"`; luego cerrar el proceso.
- `bash -n` sobre el script; YAML válido (`npx --yes yaml-lint` o similar, o `python -c "import yaml"` si hay Python).
- Docker no está disponible en este PC: la construcción de la imagen se valida en el CI tras el push.
- Commit(s) con mensajes en español, **sin trailers de coautoría**, y `git push` a `origin main`.
