# Revista Áurea · Portafolio de Camilo Jiménez Loaiza

Portafolio editorial con forma de revista: proporción áurea, espaciado Fibonacci y tres moods (Ámbar Cálido, Verde Liminal, Jazz Nocturno) que cambian según el clima o la hora. Sitio: https://camilojimenez.dev

## Cómo correr
```bash
npm install
cp .env.example .env.local   # opcional en desarrollo
npm run dev                  # http://localhost:3000
```
Scripts: `npm run lint`, `npm run typecheck`, `npm run tokens:check`, `npm run build`, `npm start`.

## Editar contenido
Todo el texto biográfico vive en `src/content/`:
- `profile.ts` (identidad, enlaces, colofón), `path.ts` (línea de tiempo), `projects.ts` (casos de estudio), `capabilities.ts` (capacidades e idiomas).
- Lo que falta se escribe `[[POR CONFIRMAR: …]]` y se muestra en estilo galerada. Pendientes actuales: URL de LinkedIn, alcance del rol de CEO, stack de LogiBot, fotos/video/resultados del AGV y el avance real de ChamberDeck (0.55 es un valor de ejemplo).

## Actualizar el proyecto en proceso
En `src/content/projects.ts`, entrada `id: "en-proceso"`: cambia `stage` (etapa actual, debe empezar igual que una de `stages`), `progress` (0 a 1) y quita `progressNote` cuando el avance sea real. Confirma con el cliente qué se puede publicar.

## Variables de entorno
Ver `.env.example`: `SITE_URL` (por defecto `https://camilojimenez.dev`), `TELEMETRY_SALT`, `SUMMARY_TOKEN`, `CONTACT_WEBHOOK_URL` y `ANTHROPIC_API_KEY` (opcional).

## Despliegue
**Principal: servidor `finca`** (Docker + Cloudflare Tunnel propio). Cada push a `main` pasa el CI, publica la imagen `ghcr.io/misterretr0/portfolio-revista-aurea` y el servidor se actualiza solo. Guía paso a paso (túnel, DNS, redirección de `www`, cabeceras de ubicación, instalación y vuelta atrás): [`deploy/finca/README.md`](deploy/finca/README.md).

Para probar la imagen en local (si tienes Docker): `docker build -t portfolio . && docker run --rm -p 3000:3000 portfolio`. Sonda de salud: `GET /api/healthz`.

**Alternativa: Vercel.** Importa el repositorio, define las variables de entorno y despliega. `/api/mood` también lee las cabeceras `x-vercel-ip-*`. Para telemetría persistente implementa `TelemetryStore` (ver `docs/ARQUITECTURA.md`).

## Dominio
`camilojimenez.dev` se compró en Cloudflare y apunta al túnel de `finca` (ver la guía de despliegue). `SITE_URL=https://camilojimenez.dev` debe estar definida.

## Documentación
`deploy/finca/README.md`, `docs/ARQUITECTURA.md`, `docs/RENDIMIENTO_120FPS.md`, `docs/ORQUESTADOR_UIUX.md`, `docs/BRIEF_ORQUESTADOR.md`.

## Privacidad
Telemetría mínima: sin cookies, sin IP en claro, respeta Do Not Track. Detalle en el colofón del sitio.
