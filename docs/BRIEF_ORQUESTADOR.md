# Brief de construcción — Portfolio "Revista Áurea" de Camilo Jiménez Loaiza

Documento de decisiones (Opus, orquestador). El desarrollo lo ejecuta Sonnet siguiendo este brief al pie de la letra.
Idioma de la UI y de la documentación: español. Código e identificadores técnicos en inglés.

## 0. Reglas no negociables

- **No inventar datos.** Solo se usan los hechos de la sección 6. Lo que falte va como marcador visible `[[POR CONFIRMAR: …]]` (en datos), con estilo de "galerada" en la UI (tipografía mono, borde punteado).
- **Sin datos sensibles:** nada de teléfono, IPs de servidores, nombres de clientes/miembros, credenciales, referencias personales.
- **Personaje original.** Inspiración *estética* rubber hose años 30 / siluetas planas tipo LCD: NO reproducir a Mr. Game & Watch, Cuphead ni ningún personaje, logo o arte existente. Personaje propio: **"Grano"**, un granito de café antropomorfo en silueta plana, brazos de manguera, guantes blancos, ojos "pie-cut", sombrero de copa bajo. SVG inline, < 6 KB.
- Rendimiento: ver sección 4. Accesibilidad: contraste AA, foco visible, `prefers-reduced-motion`, navegación por teclado.

## 1. Stack (decidido)

- **Next.js 15 (App Router) + TypeScript estricto + React 19.** CSS con **CSS Modules + variables CSS** (sin Tailwind, sin librerías de animación; sin framer-motion). Fuentes con `next/font/google`: Space Grotesk (display), Inter (texto), JetBrains Mono (datos), Special Elite (acentos, peso único).
- Validación con **zod**. Sin base de datos: telemetría en memoria + volcado opcional a archivo JSONL en `.data/` (gitignored) en desarrollo; en producción, interfaz `TelemetryStore` lista para cambiar a Vercel KV / Upstash / Postgres (dejar el adaptador en memoria y un stub documentado).
- Despliegue objetivo: Vercel (gratuito). `npm run build` debe pasar sin errores ni warnings de tipo. `npm run lint` limpio.

## 2. Estructura de carpetas

```
portfolio-revista-aurea/
├─ .github/workflows/ci.yml          # node 22: npm ci, lint, typecheck, build
├─ .github/workflows/lighthouse.yml  # opcional, manual (workflow_dispatch)
├─ docs/
│  ├─ BRIEF_ORQUESTADOR.md           # este archivo
│  ├─ ARQUITECTURA.md                # stack, carpetas, API, cómo actualizar contenido
│  ├─ RENDIMIENTO_120FPS.md          # reglas de la sección 4
│  └─ ORQUESTADOR_UIUX.md            # cómo usar Claude como orquestador UI/UX (sección 7)
├─ orchestrator/
│  ├─ design-tokens.json             # fuente única de tokens (phi, fibonacci, moods, fuentes)
│  ├─ rules.json                     # reglas UI/UX consultables por /api/ui-orchestrator
│  └─ prompts/                       # prompts reutilizables (.md) para Claude (sección 7)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx  page.tsx  globals.css  not-found.tsx  opengraph-image.tsx  robots.ts  sitemap.ts
│  │  └─ api/{mood,telemetry,telemetry/summary,projects,ui-orchestrator,contact}/route.ts
│  ├─ components/
│  │  ├─ magazine/   (Masthead, ChapterNav, Spread, Folio, PullQuote)
│  │  ├─ sections/   (Hero, PathToNeuro, Projects, ProjectCase, Capabilities, OnDemand, Contact)
│  │  ├─ mood/       (MoodProvider, MoodDial, AmbientCanvas)
│  │  ├─ character/  (Grano.tsx)
│  │  └─ photo/      (GoldenFrame, framing presets)
│  ├─ content/       (profile.ts, projects.ts, capabilities.ts, path.ts) ← ÚNICO lugar con texto biográfico
│  ├─ lib/           (tokens.ts, fibonacci.ts, mood.ts, telemetry-client.ts, telemetry-store.ts, raf.ts, hash.ts)
│  └─ types/         (index.ts)
├─ .env.example      # CONTACT_WEBHOOK_URL, TELEMETRY_SALT, SUMMARY_TOKEN, SITE_URL
└─ README.md
```

## 3. Sistema de diseño

### Geometría
- `PHI = 1.618`. Divisiones editoriales 61.8% / 38.2% (`grid-template-columns: 1.618fr 1fr`, invertible por pliego).
- Fibonacci `[1,2,3,5,8,13,21,34,55,89]` → espaciado `--s-1 … --s-89` en px (convertidos a rem), escala tipográfica áurea: base 16px × φ^n (`--t-0: 1rem`, `--t-1: 1.618rem`, `--t-2: 2.618rem`, `--t-3: 4.236rem`, `--t-4: 6.854rem` con `clamp()` fluido). Duraciones de animación en ms: 89, 144, 233, 377, 610, 987. Escalonamiento (stagger) 55 / 89 ms.
- Breakpoints: 377px, 610px, 987px, 1597px (números Fibonacci). Móvil primero.
- Marcos fotográficos en razón φ (1:1.618 vertical y horizontal).

### Moods (data-mood en `<html>`, todo vía variables CSS; cambiar mood = cambiar atributo, sin re-render pesado)
| id | Nombre | Fondo | Papel/tinta | Acento | Uso |
|---|---|---|---|---|---|
| `amber-day` | Ámbar Cálido | crema `#F6EBD9` | tinta espresso `#24150E` | ámbar `#E09A2B`, tostado `#7B4A2D` | día despejado |
| `liminal-green` | Verde Liminal | neblina `#DCE5DA` | `#1D2B22` | hoja `#1E7A52`, vena `#B6E39A` | nublado/lluvia/niebla (niebla cafetera) |
| `jazz-night` | Jazz Nocturno | `#120C14` | crema `#F3E6CF` | ámbar lámpara `#F2B544`, neón `#FF4F79` y `#3FE0D0` (sutil) | noche/madrugada |
Grano (personaje) y los nodos usan `currentColor`/variables. Textura de papel: SVG noise estático (no animado), opacidad baja. Viñeta y halo de lámpara en jazz-night = gradiente radial estático + opacity animada.

### Tipografía
Space Grotesk títulos y masthead; Inter párrafos (max 61.8ch… usar `max-width: 62ch`); JetBrains Mono para etiquetas, folios, datos, chips del stack; Special Elite solo en "notas del editor", fechas de capítulo y sellos.

## 4. Rendimiento 120+ FPS (reglas)
1. Animar solo `transform` y `opacity`. Nunca `box-shadow`, `filter`, `width/height/top/left` en animación. `will-change` solo durante la animación.
2. Un único bucle `requestAnimationFrame` compartido (`lib/raf.ts`) con delta time; se pausa con `document.hidden` y fuera de viewport (IntersectionObserver).
3. `AmbientCanvas`: Canvas 2D, ≤ 34 nodos (sinapsis) con líneas; `devicePixelRatio` limitado a 2; si `navigator.hardwareConcurrency <= 4` o `deviceMemory <= 4` → 13 nodos y 30 fps máx. Con `prefers-reduced-motion` → frame estático.
4. Revelado de secciones con IntersectionObserver + clases CSS (transform/opacity), no scroll listeners. Si hay scroll listener, `passive: true` y sin lecturas de layout.
5. Sin hidratar lo que no lo necesita: secciones como Server Components; solo son client components MoodProvider/MoodDial, AmbientCanvas, Grano (animación de parpadeo/bamboleo vía CSS), ChapterNav, acordeones, formulario de contacto, telemetría.
6. Fuentes con `display: swap` y subconjunto latin. Imágenes con `next/image`. JS de primera carga objetivo < 120 KB gz.
7. `contain: layout paint` en tarjetas; `content-visibility: auto` en pliegos inferiores.

## 5. API routes (Route Handlers, runtime nodejs, respuestas JSON tipadas)

- `GET /api/mood?tz=&hour=` → `{ mood, source: 'weather'|'time'|'manual-default', weather?: { code, isDay, tempC }, city?: string }`.
  Orden: (a) cabeceras de geolocalización aproximada del proveedor (`x-vercel-ip-latitude`, `x-vercel-ip-longitude`, `x-vercel-ip-city`) si existen; (b) si no, no llamar servicios de IP de terceros por defecto (privacidad): usar `hour` enviado por el cliente (de `Intl.DateTimeFormat`). Con lat/lon → Open-Meteo `https://api.open-meteo.com/v1/forecast?latitude=..&longitude=..&current=weather_code,is_day,temperature_2m` (sin API key, timeout 2.5 s, `next: { revalidate: 900 }`). Reglas: `is_day=0` u hora 19–5 → `jazz-night`; weather_code ∈ {3,45,48,51–67,80–82,95–99} → `liminal-green`; resto → `amber-day`. También acepta `?lat=&lon=` cuando el usuario pulsa "Usar mi ubicación exacta" (geolocation del navegador solo tras clic; redondear a 2 decimales, no guardar).
- `POST /api/telemetry` → acepta `{ type: 'view'|'section'|'mood_change'|'project_open'|'dwell', path, section?, project?, mood?, ms? , sid }` (zod, máx 2 KB, máx 20 eventos por lote). Sin cookies: `sid` aleatorio en `sessionStorage`. Sin IP en claro: si se usa, solo `sha256(ip + TELEMETRY_SALT + fecha)` truncado. Respuesta 204. Cliente: `navigator.sendBeacon`, fallback `fetch(..., { keepalive: true })`, envío por lotes en `visibilitychange`→hidden. Respetar `navigator.doNotTrack === '1'` (no enviar).
- `GET /api/telemetry/summary` → protegido con `Authorization: Bearer ${SUMMARY_TOKEN}` (si no hay token configurado → 404 en producción, abierto en desarrollo). Devuelve `{ since, totals: { views, sessions }, topSections[], topProjects[], moods: Record<Mood, number>, avgDwellMs }`.
- `GET /api/projects` → lista de `projects.ts` (incluye `status` y `progress` del proyecto en proceso). Cache `s-maxage=300`.
- `POST /api/ui-orchestrator` → `{ context: 'layout'|'typography'|'motion'|'color'|'photo'|'component', mood?, viewport?: 'mobile'|'tablet'|'laptop', question?: string }` → devuelve reglas aplicables de `orchestrator/rules.json` + tokens relevantes + (si `ANTHROPIC_API_KEY` está definida) deja un hook documentado `askClaude()` en `lib/` que NO se llama por defecto; modelo por defecto en el stub: `claude-sonnet-5-5`. Sin la key, respuesta 100% determinista desde reglas.
- `POST /api/contact` → `{ name, email, topic: 'proyecto'|'coordinacion'|'automatizacion'|'analitica'|'colaboracion'|'otro', message, website /*honeypot*/ }`; zod (message 21–2584 chars); rate-limit en memoria (5/10min por hash de IP); si `CONTACT_WEBHOOK_URL` existe → reenviar JSON (compatible con un Web App de Apps Script `doPost`); incluir en `docs/ARQUITECTURA.md` el snippet `doPost(e)` de Apps Script que guarda en una Hoja. Si no hay webhook → 202 con `{ delivered: false }` y la UI ofrece `mailto:` como alternativa.

## 6. Contenido (hechos verificados; usar SOLO esto)

**Identidad**
- Nombre: Camilo Jiménez Loaiza. Pereira, Risaralda, Colombia (Eje Cafetero).
- Formación: Ingeniería de Sistemas y Telecomunicaciones, Universidad Católica de Pereira (2022–presente; cursó décimo y último semestre). Bachiller Técnico en Diseño de Sitios Web (Instituto Técnico Superior de Pereira, 2016–2021).
- Enfoque: gestión/coordinación de proyectos, analítica de datos, desarrollo de software, automatización (orquestación de agentes con Claude, marcos de agentes, primeros pasos en LangGraph, GitHub Actions, Apps Script), investigación.
- Horizonte (visión, sin títulos): de la ingeniería de sistemas hacia redes neuronales y neurociencia. Redactar como "lo que estudio y hacia dónde voy", nunca como credencial.
- Contacto: email `camilojimenezloaiza8@gmail.com` (en `profile.ts`, editable). GitHub: `https://github.com/MisterRetr0`. LinkedIn: `[[POR CONFIRMAR: URL de LinkedIn]]`. No publicar teléfono.

**Experiencia / trayectoria (para "Camino a Neurociencia")**
- Semillero de Investigación Industria 4.0 (UCP), 2022–presente, rama de pensamiento computacional: proyectos de automatización e IoT; reconocido por contribuciones en iniciativas colaborativas.
- Programa Delfín — Verano de Investigación Científica y Tecnológica del Pacífico, Manzanillo (México), jun–ago 2024: proyecto LogiBot.
- Ponente: XIV Encuentro Regional de Semilleros de Investigación (Universidad del Quindío) y Congreso Internacional Virtual del XXIX Verano de la Investigación Científica.
- Coordinador Tecnológico, Cámara de Comercio Colombo-Americana de Miami (CACC), feb–jul 2026: gestión de plataforma de afiliados (CRM, finanzas, eventos), web, Google Suite y Zoom; planeación de automatización de procesos y configuración de un VPS como orquestador de datos y automatizaciones (n8n, APIs de Google).
- Proyectos académicos con IA: Cafetección (CNN con TensorFlow/OpenCV) y app móvil de captura segura de datos ambientales (cifrado híbrido AES–RSA, React Native + Flask). Analítica: notebooks de regresión/ML (dataset F1) y detección de fraude — mencionar solo como "práctica de analítica y ML", sin métricas.

**Proyectos destacados (4 slots, formato caso de estudio: contexto/problema · rol · enfoque/arquitectura · stack · estado/aprendizajes)**
1. `chapole` — **Chapole / chapole.com · Cafetección** (rol: CEO y líder técnico — marcar `[[POR CONFIRMAR: alcance del rol de CEO]]` como nota pequeña). Diagnóstico de cafetales por foto (roya en hojas, maduración de frutos), lema de marca "Visión artificial para el campo". Replatforming del proyecto de equipo `coffeteccion`/Coffeetection → `chapole-cafeteccion`: API FastAPI única que sirve el frontend React + Vite; pipeline de cinco agentes deterministas con coordinador y traza (agente LLM opcional con reglas de respaldo); inferencia ONNX Runtime en CPU (TensorFlow solo para entrenar/exportar); PostgreSQL con migraciones Alembic automáticas; almacén de imágenes en disco o S3; fotos no se guardan por defecto; registro por invitación; sesión en cookie httpOnly; Docker de una sola imagen; CI/CD con GitHub Actions; servidor propio con instalación desatendida y Ansible. Estado: en desarrollo; pendiente reentrenar el modelo de roya (el exportado no es válido aún), primer despliegue público y CI verde. Aprendizaje: auditoría de seguridad del sistema original y migración fuera de Firebase.
2. `logibot` — **Montacargas automatizado a escala "LogiBot"** (Pasantía de investigación, Programa Delfín 2024, Manzanillo, MX). Primera fase de un prototipo a escala de carrito autónomo para movimiento inteligente de carga en almacén, para capacitación en entornos de aprendizaje logístico. Rol: investigador pasante en equipo interuniversitario. Enfoque: definición de estructura, tecnologías/herramientas, algoritmo de movilidad autónoma con control por sensores, pruebas del prototipo; Scrum. Stack: `[[POR CONFIRMAR: microcontrolador, sensores y lenguaje]]`. Estado: fase 1 completada; presentado como ponencia.
3. `agv` — **Carro robot / AGV para logística** (Semestre 8). Vehículo guiado automático con ESP32, seguimiento de línea con 3 sensores IR, lectura RFID (MFRC522) para identificar estaciones, ultrasonido para obstáculos, máquina de estados (en ruta, en mesa, en monitor, esperando confirmación, sin WiFi) y comunicación IoT HTTP/JSON con una Raspberry Pi 5; panel con React + Node.js; Scrum. Stack: ESP32, Arduino IDE (C++), ArduinoJson, Raspberry Pi 5, React, Node.js, HTTP. Slot con `[[POR CONFIRMAR: fotos, video y resultados de pruebas]]`.
4. `en-proceso` — **Proyecto en proceso: ChamberDeck (capa de datos y automatización para una cámara de comercio)**. Un VPS recibe reportes del CRM, los guarda en PostgreSQL y alimenta un chatbot web, una hoja maestra en Google Sheets (Apps Script) y un tablero de solo lectura; filosofía "herramienta de apoyo, nunca reemplazo: ninguna escritura o envío sin aprobación humana". Stack: Python, FastAPI, PostgreSQL, cron, Apps Script, Google Sheets API, Linux/VPS, Claude como copiloto. `status: 'en-proceso'`, `stage: 'Ingesta y tablero'`, `progress: [[POR CONFIRMAR]]` (usar 0.55 como valor editable claramente marcado). Nota en datos: "confirmar con el cliente qué se puede publicar". Indicador de avance: barra segmentada en razón áurea + etapas (Descubrimiento → Ingesta → Tablero → Chat interno con aprobación humana).

**Capacidades — núcleo visible:** React, Node.js, SQL, GitHub, GitHub Actions, Apps Script, Linux, LLMs, marcos de agentes, Claude (desarrollo y orquestación UI/UX), LangGraph (principiante — mostrar etiqueta "aprendiendo"), Python, FastAPI, Docker. Idiomas: Español (nativo), Inglés B2, Francés A2.
**Capa "Solo si preguntan" (colapsada por defecto, `<details>` estilizados como fichas de archivo):**
- Habilidades blandas: Pensamiento crítico y resolución creativa · Trabajo en equipo interdisciplinario · Adaptabilidad y aprendizaje continuo · (discretas, al final) Liderazgo y negociación · Buen manejo de organización.
- Lenguajes y herramientas puntuales: C, C++, Java, PHP, JavaScript, HTML/CSS, Bootstrap, Firebase, MongoDB, TensorFlow, OpenCV, Arduino IDE, ESP32, EasyEDA, Figma, Notion, n8n, Obsidian.

## 7. Claude como orquestador UI/UX
- `orchestrator/design-tokens.json` es la fuente única; `src/lib/tokens.ts` lo importa (tipado) y `globals.css` refleja los mismos valores (documentar que se sincronizan; añadir un script `npm run tokens:check` que verifique coincidencias básicas).
- `orchestrator/rules.json`: ~21 reglas con `{ id, context[], rule, rationale, tokens[] }` (p. ej. "Divide el pliego 61.8/38.2", "Animaciones solo transform/opacity", "Máx. 3 fuentes visibles por pliego", "Contraste AA por mood", "Sujeto en intersección áurea").
- `orchestrator/prompts/`: `00-sistema-orquestador.md` (rol de Claude como director de arte UI/UX que decide con tokens/reglas), `10-nuevo-componente.md`, `20-revision-uiux.md`, `30-nuevo-proyecto-portfolio.md`, `40-adaptar-a-otro-proyecto.md`. Política de modelos documentada: **Opus para decisiones y orquestación; Sonnet para implementación; Haiku para tareas mecánicas.**

## 8. Secciones (pliegos) y navegación
Masthead tipo revista ("REVISTA ÁUREA · Nº 01 · Edición [mes año dinámico]") + índice de capítulos fijo: en móvil barra inferior con 5 chapas; en tablet/laptop índice lateral vertical con folios (01, 02, 03, 05, 08 — numeración Fibonacci).
1. **Portada** (`#portada`): titular grande en Space Grotesk, "Ingeniero de Sistemas · Proyectos · Datos · Software · Automatización con agentes", bajada con el horizonte neuro, Grano saludando, AmbientCanvas de sinapsis detrás, MoodDial (dial tipo reloj, 3 posiciones, accesible como radiogroup) + botón "Usar mi ubicación exacta". Espiral áurea SVG sutil como guía de composición.
2. **Camino a la neurociencia** (`#camino`): línea de tiempo vertical en espiral/escalera Fibonacci: Bachiller técnico → UCP → Semillero I4.0 → Delfín 2024 → ponencias → Coordinación tecnológica CACC → Chapole → horizonte: redes neuronales y neurociencia (punteado, "en el horizonte"). Guiño cafetero: hojas de cafeto y montañas en línea fina.
3. **Proyectos** (`#proyectos`): 4 tarjetas en grilla áurea; al abrir → caso de estudio en panel/diálogo accesible (`<dialog>`), dispara telemetría `project_open`. Cada caso con `GoldenFrame` placeholder.
4. **Capacidades** (`#capacidades`): núcleo visible + idiomas con barras segmentadas (sin porcentajes inventados: B2/A2 como etiqueta CEFR) + capa "Solo si preguntan".
5. **Contacto** (`#contacto`): formulario + mailto + GitHub + LinkedIn placeholder.
Pie: "Colofón" con stack, nota de privacidad de telemetría (qué se mide y qué no), crédito tipográfico.

**GoldenFrame / guías fotográficas:** componente con props `framing: 'frente'|'perfil'|'lejos'|'cenital'|'contrapicado'|'detalle'`, `orientation`, `src?`. Sin `src` muestra placeholder con líneas al 38.2/61.8 %, espiral áurea, punto de sujeto recomendado y zona de aire sombreada, más una leyenda breve por encuadre (p. ej. perfil: sujeto en tercio áureo izquierdo, mirada hacia el 61.8 % libre). Incluir una mini "hoja de contacto" con los 6 encuadres en la sección Portada o Colofón (colapsable).

## 9. Entregables de Sonnet
- Proyecto completo, `npm install` hecho, `npm run lint` y `npm run build` sin errores.
- `git init` con commit inicial (sin remoto, sin push). `.gitignore` con `.env*` (excepto `.env.example`), `.data/`, `.next/`, `node_modules/`.
- README en español: cómo correr, cómo editar contenido (`src/content/`), cómo actualizar el proyecto en proceso, variables de entorno, despliegue en Vercel, dominio.
- Informe final breve: archivos clave, resultado de build/lint, tamaño de First Load JS, cualquier desviación del brief.
