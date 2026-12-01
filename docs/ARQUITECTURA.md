# Arquitectura

## Stack
Next.js 15 (App Router) + React 19 + TypeScript estricto, CSS Modules con variables CSS, zod para validación. Sin Tailwind ni librerías de animación. Fuentes con `next/font/google`: Space Grotesk, Inter, JetBrains Mono y Special Elite. Despliegue objetivo: Vercel.

## Carpetas
- `src/app`: `layout.tsx`, `page.tsx`, `globals.css` (tokens), `robots.ts`, `sitemap.ts`, `opengraph-image.tsx`, `not-found.tsx` y `api/*`.
- `src/components`: `magazine/` (Masthead, ChapterNav, Spread, Folio, PullQuote, Galerada, Reveal/Telemetry), `sections/`, `mood/` (MoodProvider, MoodDial, AmbientCanvas), `character/Grano.tsx`, `photo/` (GoldenFrame, framings, ContactSheet).
- `src/content`: único lugar con texto biográfico (`profile`, `projects`, `capabilities`, `path`).
- `src/lib`: tokens, fibonacci, mood, raf (bucle único), telemetría (cliente y store), hash, rate-limit, rules, `ask-claude` (hook opcional).
- `orchestrator/`: `design-tokens.json`, `rules.json`, `prompts/`.

## Componentes cliente
Solo MoodProvider, MoodDial, AmbientCanvas, ChapterNav, ProjectsBoard (diálogo), ContactForm, RevealController, TelemetryRoot y Edition. `Grano` es un Server Component: su animación es CSS puro.

## Moods
`data-mood` en `<html>` (`amber-day`, `liminal-green`, `jazz-night`). El script de arranque en `<head>` aplica el mood guardado antes de pintar. Detección: `GET /api/mood` y hora local (`Intl`); el dial manual guarda la elección en `localStorage`.

## API
| Ruta | Descripción |
|---|---|
| `GET /api/mood?tz=&hour=&lat=&lon=` | Mood por clima (cabeceras de geolocalización del proveedor o coordenadas redondeadas a 2 decimales enviadas tras clic), si no por hora local. Sin servicios de IP de terceros. |
| `POST /api/telemetry` | Lote `{ sid, events[≤20] }` (o evento suelto con `sid`), máx. 2 KB, responde 204. Sin cookies. |
| `GET /api/telemetry/summary` | `Authorization: Bearer $SUMMARY_TOKEN`. Sin token: 404 en producción, abierto en desarrollo. |
| `GET /api/projects` | Proyectos de `projects.ts`; `s-maxage=300`. |
| `POST /api/ui-orchestrator` | Reglas y tokens deterministas por contexto. `askClaude()` existe pero no se llama. |
| `POST /api/contact` | zod, honeypot, rate-limit 5/10 min por hash de IP, reenvío a `CONTACT_WEBHOOK_URL` o 202 `{ delivered: false }`. |

## Telemetría
Cliente: `sendBeacon` con respaldo `fetch(..., { keepalive: true })`, envío por lotes al pasar a `hidden`, respeta Do Not Track y usa un `sid` aleatorio en `sessionStorage`. Servidor: `TelemetryStore` en memoria (más volcado JSONL en `.data/` solo en desarrollo). Para producción implementa la interfaz con Vercel KV, Upstash o Postgres (stub documentado en `src/lib/telemetry-store.ts`); la memoria de una función serverless no persiste entre instancias.

## Cómo actualizar contenido
Edita `src/content/*.ts`. Los pendientes se escriben `[[POR CONFIRMAR: …]]` y se renderizan con estilo de galerada. El proyecto en proceso está en `projects.ts` (`id: "en-proceso"`, campos `stage`, `progress`, `stages`).

## Tokens
`orchestrator/design-tokens.json` es la fuente; `src/lib/tokens.ts` lo importa y `globals.css` refleja los valores. Verifica con `npm run tokens:check`.

## Contacto con Apps Script
Despliega como Web App (ejecutar como tú, acceso: cualquiera) y pega la URL en `CONTACT_WEBHOOK_URL`:

```js
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Contactos")
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet("Contactos");
  sheet.appendRow([new Date(), data.name, data.email, data.topic, data.message]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## CI
`.github/workflows/ci.yml` (Node 22): `npm ci`, lint, typecheck, tokens:check y build. `lighthouse.yml` es manual.
