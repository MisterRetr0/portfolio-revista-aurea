# Despliegue de camilojimenez.dev en el servidor "finca"

El portafolio corre en `finca` (portátil con Ubuntu Server, Docker y Tailscale) detrás de un **Cloudflare Tunnel propio**. No se abre ningún puerto en el router. Está aislado de Cafetección: proyecto Compose aparte en `/srv/portfolio`, túnel propio, redes propias.

```
visitante → Cloudflare (HTTPS) → túnel "portfolio" → cloudflared → portfolio:3000
```

Cada push a `main` pasa el CI, publica la imagen en `ghcr.io/misterretr0/portfolio-revista-aurea` (`:latest` y `:sha-<corto>`) y el servidor la recoge solo cada 5 minutos (con vuelta atrás automática si la nueva no queda sana).

Los comandos marcados **PowerShell** se ejecutan en tu PC; los marcados **bash**, en `finca`. No pegues el token del túnel en ningún chat ni archivo del repositorio.

## 1. Hacer público el paquete en ghcr

GitHub → tu perfil → Packages → `portfolio-revista-aurea` → Package settings → Change visibility → Public. (Así el servidor descarga la imagen sin token. El paquete aparece tras el primer workflow "Imagen" correcto.)

## 2. Crear el túnel en Cloudflare

Cloudflare → Zero Trust → Networks → Tunnels → Create a tunnel → tipo **Cloudflared** → nombre `portfolio`. En la pantalla del instalador copia solo el **token** (la cadena larga tras `--token`). No sigas los pasos de instalación que muestra: se instala con Compose.

## 3. Ruta pública

En el túnel `portfolio` → Published application routes (Public hostname) → Add:

| Hostname | Servicio |
| --- | --- |
| `camilojimenez.dev` | `http://portfolio:3000` |
| `www.camilojimenez.dev` | `http://portfolio:3000` |

Antes, en DNS de la zona `camilojimenez.dev`, borra los registros A/AAAA/CNAME previos del apex y de `www` si los hay (los de Vercel, por ejemplo); Cloudflare crea los CNAME del túnel al guardar la ruta.

## 4. Redirigir www al dominio sin www

Rules → Redirect Rules → Create rule (o la plantilla "Redirect from WWW to root"):

- Si: Hostname es igual a `www.camilojimenez.dev`
- Entonces: Dynamic, `concat("https://camilojimenez.dev", http.request.uri.path)`, código **301**, conservar query string.

## 5. Cabeceras de ubicación

Rules → Transform Rules → Managed Transforms → activar **Add visitor location headers**. Sin esto `/api/mood` no recibe `cf-iplatitude` / `cf-iplongitude` y cae a la hora local del navegador.

## 6. SSL/TLS

SSL/TLS → Overview → modo **Full**. SSL/TLS → Edge Certificates → activar **Always Use HTTPS**.

## 7. Instalar en el servidor

Copia la carpeta (PowerShell, desde la raíz del repo; `finca` es el nombre en Tailscale):

```powershell
scp -r deploy/finca operador@finca:/tmp/portfolio-finca
```

Entra al servidor:

```powershell
ssh operador@finca
```

Crea la estructura (bash):

```bash
sudo install -d -m 755 /srv/portfolio
sudo install -d -m 700 /srv/portfolio/config
sudo install -m 644 /tmp/portfolio-finca/docker-compose.yml /srv/portfolio/docker-compose.yml
sudo touch /srv/portfolio/.env
```

Secreto del túnel (el comando te pide el token sin mostrarlo ni guardarlo en el historial):

```bash
read -rsp "Token del túnel: " TOKEN; echo
printf 'TUNNEL_TOKEN=%s\n' "$TOKEN" | sudo tee /srv/portfolio/config/cloudflared.secretos.env >/dev/null
unset TOKEN
sudo chmod 600 /srv/portfolio/config/cloudflared.secretos.env
```

Configuración del portafolio (genera los secretos en el propio servidor):

```bash
sudo tee /srv/portfolio/config/portfolio.env >/dev/null <<EOF
SITE_URL=https://camilojimenez.dev
TELEMETRY_SALT=$(openssl rand -hex 32)
SUMMARY_TOKEN=$(openssl rand -hex 32)
EOF
sudo chmod 600 /srv/portfolio/config/portfolio.env
```

Scripts y unidades systemd:

```bash
sudo install -m 755 /tmp/portfolio-finca/scripts/portfolio-actualizar /usr/local/sbin/portfolio-actualizar
sudo install -m 644 /tmp/portfolio-finca/systemd/portfolio.service /etc/systemd/system/
sudo install -m 644 /tmp/portfolio-finca/systemd/portfolio-actualizar.service /etc/systemd/system/
sudo install -m 644 /tmp/portfolio-finca/systemd/portfolio-actualizar.timer /etc/systemd/system/
```

Primera descarga y arranque:

```bash
sudo docker pull ghcr.io/misterretr0/portfolio-revista-aurea:latest
sudo systemctl daemon-reload
sudo systemctl enable --now portfolio.service portfolio-actualizar.timer
```

Limpieza:

```bash
rm -rf /tmp/portfolio-finca
```

Para leer el resumen de telemetría necesitas `SUMMARY_TOKEN`: `sudo grep SUMMARY_TOKEN /srv/portfolio/config/portfolio.env`.

## 8. Comprobaciones

Contenedores sanos:

```bash
cd /srv/portfolio && sudo docker compose ps
```

Desde fuera (PowerShell):

```powershell
curl.exe -fsS https://camilojimenez.dev/api/healthz
```

Debe responder `{"ok":true}`. Registro de actualizaciones:

```bash
journalctl -t portfolio-actualizar
```

Consumo (límites: portafolio 0,5 CPU / 384 MB; cloudflared 0,25 CPU / 128 MB):

```bash
sudo docker stats --no-stream
```

Aislamiento de Cafetección (los dos deben imprimir `aislado`):

```bash
sudo docker exec portfolio-portfolio-1 node -e "require('dns').lookup('app',e=>{console.log(e?'aislado':'VISIBLE');process.exit(e?0:1)})"
sudo docker exec portfolio-portfolio-1 node -e "require('dns').lookup('db',e=>{console.log(e?'aislado':'VISIBLE');process.exit(e?0:1)})"
```

Ubicación: abre `https://camilojimenez.dev/api/mood` en el navegador; con la transformación activa debe traer `"source":"weather"` y tu ciudad.

## 9. Vuelta atrás y apagado

Ver qué versión corre y cuáles hay:

```bash
grep PORTFOLIO_IMAGE /srv/portfolio/.env
sudo docker image ls ghcr.io/misterretr0/portfolio-revista-aurea
```

Volver a mano a una imagen concreta (sustituye el digest; el timer volvería a `:latest` en 5 minutos, así que detenlo antes):

```bash
sudo systemctl stop portfolio-actualizar.timer
sudo sed -i 's|^PORTFOLIO_IMAGE=.*|PORTFOLIO_IMAGE=ghcr.io/misterretr0/portfolio-revista-aurea@sha256:DIGEST|' /srv/portfolio/.env
cd /srv/portfolio && sudo docker compose up -d --wait portfolio
```

Reactivar las actualizaciones:

```bash
sudo systemctl start portfolio-actualizar.timer
```

Apagar solo el portafolio (Cafetección no se toca):

```bash
sudo systemctl disable --now portfolio-actualizar.timer portfolio.service
cd /srv/portfolio && sudo docker compose down
```

## Volumen de datos (opcional, no aplicado)

Hoy la telemetría vive en memoria y se pierde al reiniciar. Si implementas un `TelemetryStore` en disco, reserva un volumen aparte con espacio sin asignar de `ubuntu-vg`. Aviso: el servidor va sin cifrado de disco, así que el volumen tampoco está cifrado.

```bash
sudo lvcreate -L 5G -n portfolio-data ubuntu-vg
sudo mkfs.ext4 -L portfolio-data /dev/ubuntu-vg/portfolio-data
sudo install -d /srv/portfolio/data
```

Añade a `/etc/fstab` la línea con el UUID (`sudo blkid /dev/ubuntu-vg/portfolio-data` lo muestra):

```
UUID=<uuid-de-blkid>  /srv/portfolio/data  ext4  nodev,nosuid,noexec,noatime  0  2
```

```bash
sudo mount -a
sudo chown 10001:10001 /srv/portfolio/data
```

En `docker-compose.yml`, descomenta en el servicio `portfolio`:

```yaml
    volumes:
      - ./data:/app/data
```

y aplica con `cd /srv/portfolio && sudo docker compose up -d portfolio`.

## Opcional: camilo.chapole.com → camilojimenez.dev

En la zona `chapole.com`: Rules → Redirect Rules → Si Hostname es igual a `camilo.chapole.com`, entonces Static, URL `https://camilojimenez.dev`, 301. El registro DNS de `camilo` debe existir con proxy activado (nube naranja); un `AAAA 100::` basta.

## Sobre `cf-connecting-ip`

El código usa `cf-connecting-ip` como IP del cliente (para el hash de telemetría y los límites). Solo es de fiar porque el único camino hacia el contenedor es cloudflared: no hay puertos publicados. No publiques `ports:` en el compose ni pongas otro proxy delante sin revisar `src/lib/hash.ts`.
