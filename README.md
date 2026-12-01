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

## Despliegue en Vercel
1. Sube el repositorio a tu cuenta (este proyecto no incluye remoto) e impórtalo en Vercel.
2. Define las variables de entorno en Project Settings.
3. Despliega. Para telemetría persistente implementa `TelemetryStore` con KV/Upstash/Postgres (ver `docs/ARQUITECTURA.md`).

## Dominio
El dominio definitivo es `camilojimenez.dev` (comprado en Cloudflare; el despliegue es en Vercel).
1. En Vercel, Project Settings > Domains: agrega `camilojimenez.dev` y `www.camilojimenez.dev`.
2. En Cloudflare DNS crea los registros que Vercel indique (normalmente `A @ 76.76.21.21` y `CNAME www cname.vercel-dns.com`) en modo **DNS only** (nube gris).
3. En Vercel configura la redirección de `www` al dominio apex (`camilojimenez.dev`).
4. Verifica que `SITE_URL=https://camilojimenez.dev` esté definida.

## Documentación
`docs/ARQUITECTURA.md`, `docs/RENDIMIENTO_120FPS.md`, `docs/ORQUESTADOR_UIUX.md`, `docs/BRIEF_ORQUESTADOR.md`.

## Privacidad
Telemetría mínima: sin cookies, sin IP en claro, respeta Do Not Track. Detalle en el colofón del sitio.
