# Guía: LinkedIn, GitHub y dominio — identidad "Revista Áurea"

Todo lo que sigue sale de tu CV y de tus proyectos en disco. Lo marcado `[[ ]]` lo confirmas tú antes de publicarlo.
Proporción: lo técnico y los proyectos llevan ~61.8 % del espacio; las habilidades blandas y los lenguajes puntuales, ~38.2 % o menos.

---

## 1. Dominio: ✅ `camilojimenez.dev` (comprado en Cloudflare, 30 nov 2026)

**Conectarlo a Vercel (cuando el sitio esté desplegado):**
1. En Vercel: Project → Settings → Domains → añade `camilojimenez.dev` y `www.camilojimenez.dev`, y elige que `www` redirija al apex.
2. En Cloudflare → camilojimenez.dev → DNS: crea exactamente los registros que te muestre Vercel (normalmente `A @ 76.76.21.21` y `CNAME www cname.vercel-dns.com`).
3. En esos registros, el **proxy en "DNS only" (nube gris)**: así Vercel emite el certificado y recibe la geolocalización aproximada que usa `/api/mood`.
4. `.dev` obliga a usar HTTPS (HSTS precargado): hasta que Vercel emita el certificado, el sitio no abre. Es normal y tarda unos minutos.
5. Correo: con **Cloudflare Email Routing** (gratis) puedes reenviar `hola@camilojimenez.dev` a tu Gmail y usarlo en el portfolio y en LinkedIn.

### Notas originales sobre la elección

**Para lanzar, no.** Vercel te da `camilo-jimenez.vercel.app` (o similar) gratis, con HTTPS, y sirve para LinkedIn y para propuestas.
**Para la marca freelance, sí conviene**, y es barato (unos 10–15 USD al año). Propuestas, por orden:

| Opción | Para qué | Nota |
|---|---|---|
| `camilojimenez.dev` | Recomendada. Corto, técnico, con tu nombre | `.dev` exige HTTPS (Vercel lo da) |
| `camilojimenez.co` | Guiño a Colombia, bueno para clientes locales | Un poco más caro |
| `cjl.studio` / `camilojl.com` | Si los anteriores están ocupados | `.com` es lo más universal |
| `aurea.camilojimenez.dev` | Subdominio para la "revista" si luego quieres un blog aparte | Gratis una vez tengas el dominio |

- **No uses `chapole.com` para el portfolio:** es la marca de Chapole. Desde el caso de estudio pon un enlace a chapole.com.
- Compra en Cloudflare Registrar (precio de costo, ya lo usas en Cafetección) y apunta el DNS a Vercel. Luego cambia `SITE_URL` en `.env` y en `src/app/sitemap.ts`.
- Comprueba tú mismo que el dominio esté libre: yo no consulté ningún registrador.

---

## 2. GitHub (`MisterRetr0`)

### 2.1 Repositorio del portfolio
- Nombre sugerido: `portfolio-revista-aurea` (público, porque es tu carta de presentación).
- Descripción: `Portfolio editorial interactivo · Next.js + TypeScript · proporción áurea y Fibonacci · mood climático · 120 FPS`
- Topics: `portfolio` `nextjs` `typescript` `golden-ratio` `fibonacci` `open-meteo` `claude` `ui-ux` `github-actions`
- Website: la URL de Vercel o tu dominio.
- Para crearlo y subirlo (cuando decidas):
```powershell
cd "$HOME\Documents\portfolio-revista-aurea"
```
```powershell
gh repo create MisterRetr0/portfolio-revista-aurea --public --source . --push
```

### 2.2 Perfil: renombrar o mantener `MisterRetr0`
Si quieres que te encuentren por tu nombre, puedes cambiar el usuario a uno como `camilojimenezl` (GitHub redirige el usuario anterior durante un tiempo, pero los remotos de Cafetección habría que actualizarlos). Si no, deja `MisterRetr0` y pon tu nombre real en el perfil.

**Name:** Camilo Jiménez Loaiza
**Bio (160 car.):**
> Ingeniero de Sistemas · Proyectos, datos y automatización con agentes (Claude, LangGraph, GitHub Actions, Apps Script) · Eje Cafetero → redes neuronales

**Location:** Pereira, Colombia · **Website:** tu dominio · **Pronoun / company:** opcional (Chapole).

### 2.3 README de perfil (repo `MisterRetr0/MisterRetr0`)
```markdown
### Hola, soy Camilo Jiménez ☕︎

Ingeniero de Sistemas y Telecomunicaciones (Universidad Católica de Pereira). Coordino proyectos,
analizo datos y construyo software y automatizaciones con agentes: Claude como copiloto y
orquestador, primeros pasos con LangGraph, CI/CD con GitHub Actions y flujos con Apps Script.

**Ahora mismo**
- 🌱 **Chapole · Cafetección**: diagnóstico de cafetales por foto (FastAPI, ONNX Runtime, React, Docker, agentes con traza)
- 🗂️ **Proyecto en curso**: capa de datos y automatización para una cámara de comercio (PostgreSQL, Apps Script, VPS)
- 🧠 **Hacia dónde voy**: redes neuronales y neurociencia

**Investigación**: Programa Delfín 2024 (LogiBot, montacargas autónomo a escala) · Semillero Industria 4.0 · ponente en encuentros de semilleros

**Núcleo**: React · Node.js · SQL · Python · FastAPI · Docker · Linux · GitHub Actions · Apps Script · LLMs / agentes

📖 Portfolio: [revista áurea](https://TU-DOMINIO) · 💼 [LinkedIn](https://linkedin.com/in/[[tu-usuario]])
```

### 2.4 Repos que fijar (máx. 6), por orden
1. `portfolio-revista-aurea`
2. `Cafeteccion`: hoy es **privado**. Antes de hacerlo público revisa `docs/seguridad/AUDITORIA_DATOS.md` (credenciales del sistema original revocadas) y que `entregas/` y `docs/**/privado/` sigan fuera de Git. Otra opción: un repo público `chapole-cafeteccion-showcase` con README, arquitectura y capturas, sin código sensible.
3. `agv-esp32-logistica`: sube el sketch del carro (`CAR2LOGICWIFI6of.ino`) con un README; **quita antes el SSID y la contraseña WiFi** si están en el código.
4. `logibot-delfin-2024`: README del caso, póster o ponencia y fotos (si tienes los permisos del equipo).
5. `ml-analitica-f1`: notebooks de regresión de F1 limpios (sin `client_secret.json` ni tokens).
6. `claude-uiux-orchestrator`: la carpeta `orchestrator/` del portfolio como plantilla reutilizable.

**Plantilla de README para cada repo:** Contexto/problema → Mi rol → Arquitectura (diagrama) → Stack → Cómo correrlo → Estado y aprendizajes → Licencia. Es la misma estructura de caso de estudio que usa el portfolio.

**Higiene:** activa *secret scanning* y *push protection* (Settings → Code security). Cafetección ya usa gitleaks; reutiliza `.gitleaks.toml` en los demás repos.

---

## 3. LinkedIn

### 3.1 Titular (220 car.), elige uno
- **A (recomendado):** `Ingeniero de Sistemas | Gestión de proyectos · Analítica de datos · Automatización con agentes (Claude, LangGraph, Apps Script, GitHub Actions) | Freelance | Eje Cafetero → redes neuronales`
- **B (más freelance):** `Coordino proyectos y automatizo procesos con datos y agentes de IA | Ingeniería de Sistemas | Disponible para proyectos freelance`
- **C (más investigación):** `Ingeniero de Sistemas en camino a redes neuronales y neurociencia | Proyectos, datos y software | Programa Delfín 2024`

> "Ingeniero de Sistemas": si aún no tienes el título, usa "Ingeniería de Sistemas y Telecomunicaciones (último semestre)" hasta graduarte. `[[confirmar]]`

### 3.2 Acerca de
```
Soy Camilo Jiménez, de Pereira, en el corazón del Eje Cafetero. Estudio Ingeniería de Sistemas y
Telecomunicaciones en la Universidad Católica de Pereira y trabajo donde se cruzan cuatro cosas:
coordinar proyectos, entender datos, escribir software y automatizar lo repetitivo.

Lo que hago hoy
• Coordinación de proyectos tecnológicos: del requerimiento a la entrega, con Scrum y documentación clara.
• Analítica de datos: limpieza, modelos de regresión y clasificación, tableros para decidir.
• Desarrollo: React, Node.js, Python/FastAPI, SQL, Docker y Linux.
• Automatización con agentes: Claude como copiloto y orquestador, primeros pasos con LangGraph,
  CI/CD con GitHub Actions y flujos con Apps Script y n8n, siempre con una persona aprobando lo importante.

Proyectos
• Chapole · Cafetección: diagnóstico de cafetales por foto con visión artificial (ONNX, agentes con traza).
• LogiBot (Programa Delfín 2024, México): montacargas autónomo a escala para capacitación logística.
• AGV con ESP32: carro robot que sigue líneas y se comunica por IoT con una Raspberry Pi.

Hacia dónde voy: de la ingeniería de sistemas hacia las redes neuronales y la neurociencia.

¿Tienes un proceso que automatizar, datos que ordenar o un proyecto que coordinar? Escríbeme.
📖 Portfolio: [tu dominio]
```

### 3.3 Experiencia (entradas)
- **Coordinador Tecnológico · Cámara de Comercio Colombo-Americana de Miami (CACC)** · feb 2026 – jul 2026 · Remoto
  - Gestión de la plataforma de afiliados (CRM, finanzas, eventos), la web, Google Workspace y Zoom.
  - Planeación de la automatización de procesos y montaje de un VPS como orquestador de datos (n8n, APIs de Google).
  - Enlace con el soporte técnico de la plataforma y propuesta de un chatbot institucional.
  - Si lo de ChamberDeck sigue como freelance, añade otra entrada aparte: **Consultor de datos y automatización (freelance)** `[[confirmar fechas y qué se puede publicar]]`.
- **Fundador / CEO · Chapole** `[[confirmar fecha de inicio y nombre del cargo]]`: visión artificial para el campo; replatforming de Coffeetection → Cafetección (FastAPI, Docker, GitHub Actions, agentes).
- **Investigador pasante · Programa Delfín** · jun – ago 2024 · Manzanillo, México: LogiBot, primera fase del prototipo; Scrum interuniversitario.
- **Semillero de Investigación Industria 4.0 · UCP** · 2022 – presente: pensamiento computacional, automatización e IoT.

### 3.4 Aptitudes (orden = prioridad; LinkedIn muestra las 5 primeras)
1. Gestión de proyectos · 2. Análisis de datos · 3. Automatización de procesos · 4. Large Language Models (LLM) · 5. React.js
Luego: Node.js, SQL, Python, FastAPI, GitHub Actions, Google Apps Script, Linux, Docker, LangGraph, Scrum.
Blandas (solo 3, al final): Pensamiento crítico, Trabajo en equipo interdisciplinario, Adaptabilidad.
Puntuales (opcional): C++, Arduino, ESP32, Figma.

### 3.5 Destacados (Featured)
1. Portfolio (enlace) · 2. Caso Chapole/Cafetección · 3. Ponencia LogiBot / Delfín (PDF o póster) · 4. Repo del portfolio en GitHub.

### 3.6 Otros ajustes
- **Idiomas:** Español (nativo), Inglés (B2, competencia profesional), Francés (A2, elemental).
- **Open to work → Servicios:** Gestión de proyectos, Análisis de datos, Automatización, Desarrollo web.
- **URL personalizada:** `linkedin.com/in/camilo-jimenez-loaiza` (o la que esté libre). Después ponla en `src/content/profile.ts` en lugar de `[[POR CONFIRMAR]]`.
- **Banner (1584×396):** usa la portada del portfolio en mood *Jazz Nocturno* o *Verde Liminal*; el texto va en el 61.8 % derecho porque la foto de perfil tapa la esquina izquierda.
- **Foto:** encuadre "frente" de las guías del portfolio, ojos en la línea del 38.2 % superior.

### 3.7 Publicación de lanzamiento
```
Publiqué mi portfolio como una revista: cinco capítulos con proporción áurea y la sucesión de Fibonacci
en la grilla, la tipografía y hasta en la duración de las animaciones.
El sitio cambia de ambiente según el clima y la hora de quien lo visita (ámbar de día, verde de niebla
cafetera, jazz de noche), sin pedir tu ubicación.
Lo construí con Next.js y TypeScript, con Claude orquestando las decisiones de UI/UX.
Ahí cuento Chapole, LogiBot (Delfín 2024), mi carro robot con ESP32 y lo que estoy construyendo ahora.
👉 [enlace]
#IngenieríaDeSistemas #Automatización #AnalíticaDeDatos #IA #EjeCafetero
```

---

## 4. Lista de pendientes antes de publicar
- [ ] URL de LinkedIn → `src/content/profile.ts`
- [ ] Alcance del rol de CEO en Chapole y fecha
- [ ] Stack exacto de LogiBot (microcontrolador, sensores)
- [ ] Fotos y video del AGV y de LogiBot (permisos del equipo)
- [ ] Qué se puede publicar de ChamberDeck y su avance real (`progress`)
- [ ] Estado del título (graduado o último semestre)
- [ ] Dominio comprado y `SITE_URL` actualizado
