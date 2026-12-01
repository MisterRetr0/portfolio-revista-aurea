# Brief de rediseño v2 — menos "IA", una sola voz tipográfica (Opus)

Crítica de Camilo: "Mucho cambio entre fuentes. Exceso de ser tipo IA." Medición de la portada actual: 4 familias, ~30 combinaciones de tamaño/caja/tracking, más de 100 elementos en monoespaciada. Este brief manda sobre `BRIEF_ORQUESTADOR.md` en todo lo que contradiga.

## 1. Tipografía: una sola familia
- **Solo Space Grotesk** (pesos 400, 500, 700) para todo: titulares, texto, navegación, datos. Eliminar Inter, JetBrains Mono y Special Elite de `layout.tsx`, CSS, tokens (`orchestrator/design-tokens.json`, `src/lib/tokens.ts`), reglas (`orchestrator/rules.json`: la regla de fuentes pasa a "una familia, máx. 2 pesos por pliego") y docs. Ajustar `tokens:check`.
- **Exactamente 5 tamaños** (escala áurea, fluida con `clamp`), nombrados y únicos en todo el sitio:
  `--fs-small` 14px · `--fs-body` 18px (line-height 1.55) · `--fs-lead` 26px (lh 1.3) · `--fs-head` 42px (lh 1.1) · `--fs-display` clamp(56px, 11vw, 110px) (lh 0.95).
  Ningún `font-size` suelto fuera de esas variables (incluido SVG de GoldenFrame: usar `--fs-small`).
- **Sin `text-transform: uppercase` y sin `letter-spacing` positivo** en ninguna parte. Tracking negativo solo en `--fs-head` y `--fs-display`.
- Cifras con `font-variant-numeric: tabular-nums` donde haya fechas o folios (eso sustituye a la mono).
- Jerarquía por tamaño, peso y espacio en blanco; no por cambiar de fuente.

## 2. Quitar los tics de "plantilla IA"
- Fuera los "eyebrows"/kickers: nada de "01 · PORTADA", "Casos de estudio", "Nota del editor", "Solo si preguntan" como rótulo pequeño sobre el título. Cada pliego abre con su titular y punto.
- Fuera las cadenas con separador "·" ("PROYECTOS · DATOS · SOFTWARE…"). Si hay que enumerar, una frase normal.
- Fuera chips/pills/etiquetas con borde (stack, idiomas, estados, etapas). El stack se escribe como una línea de texto: "Python, FastAPI, PostgreSQL, Docker." Los estados ("En desarrollo") como texto en `--fs-small`, sin punto de color.
- Botones: como mucho uno por pliego con fondo sólido (el envío del formulario). El resto, enlaces de texto subrayados (`text-underline-offset: 0.2em`).
- Menos cajas: sin tarjetas con borde para proyectos ni capacidades. Separación con filetes horizontales de 1px y espacio Fibonacci.
- **AmbientCanvas fuera de la portada.** La red de "sinapsis" detrás del titular es el cliché más visible. Sustituir por luz: un halo radial estático del color del mood (lámpara ámbar / niebla verde / foco de jazz) con un único `opacity` animado muy lento (≥ 6 s), respetando `prefers-reduced-motion`. Conservar el canvas de nodos solo como un dibujo pequeño y quieto (≤ 13 nodos, sin animación) al final de "Camino", donde se habla del horizonte de redes neuronales; o eliminarlo si no queda bien. Borrar código muerto.
- Espiral áurea decorativa: fuera del hero. La geometría áurea se nota en la composición (columnas 61.8/38.2, márgenes, escala), no dibujada.
- Grano (personaje) se queda en la portada, algo más pequeño, sin flotar sobre el titular; un solo gesto (saludo) y parpadeo. Dial de mood más discreto: tres enlaces de texto ("Día · Niebla · Noche" escrito como tres enlaces separados por espacio, el activo en peso 700) en la cabecera, no un reloj grande. El botón de ubicación exacta pasa a enlace pequeño dentro del pie.
- Navegación: en escritorio, índice lateral con los nombres de capítulo en `--fs-small`, horizontal (no texto rotado 90°); los números Fibonacci de folio pueden quedarse delante del nombre en el mismo tamaño y fuente. En móvil, barra inferior solo con nombres.

## 3. Composición editorial
- Retícula de 2 columnas 1.618fr / 1fr en ≥987px; en móvil una columna. Márgenes y gaps con la escala Fibonacci existente.
- Portada: nombre y titular grandes en la columna ancha; en la estrecha, Grano y una bajada de 2–3 líneas. Mucho aire.
- Proyectos: lista editorial, no grid de tarjetas. Cada proyecto: número grande en `--fs-head` peso 400 a la izquierda, título en `--fs-lead` peso 700, una línea de descripción, la línea de stack en `--fs-small`, y un enlace "Leer el caso". Filete entre proyectos. El `<dialog>` del caso se mantiene con la misma tipografía única y sin chips; las etapas del proyecto en proceso como lista numerada simple con la etapa actual en negrita.
- Capacidades: dos columnas de texto (núcleo | idiomas). Lo bajo demanda como dos `<details>` con resumen en texto normal ("Habilidades blandas", "Otros lenguajes y herramientas"), sin cajas, con un "+" de texto.
- Camino: línea de tiempo como lista con año a la izquierda (tabular) y texto a la derecha; sin círculos ni guiones decorativos.
- Colores: un acento por mood, usado solo en enlaces, el número de proyecto activo/hover y el halo. Tinta y papel del mood para el resto.
- Animación: solo revelado suave (opacity + translateY 8px, 377 ms) por pliego, no por elemento; sin stagger en cascada.

## 4. Texto: sonar a Camilo, no a eslogan
Reescribir los textos de `src/content/*.ts` y de los componentes con estas reglas (sin añadir hechos nuevos; los `[[POR CONFIRMAR]]` se mantienen):
- Primera persona, frases normales y concretas. Nada de aforismos ni frases tipo póster ("no una credencial, un rumbo", "contados con método", "Esto es lo que…").
- Prohibido el patrón "no X, sino Y" / "no X: Y", las tríadas efectistas y los dos puntos dramáticos.
- Titulares descriptivos: p. ej. "Camilo Jiménez Loaiza" + "Ingeniería de sistemas, datos y automatización desde Pereira"; "Proyectos"; "De dónde vengo y hacia dónde voy"; "Herramientas"; "Contacto".
- Sin emojis. Sin signos de exclamación.

## 5. Verificación
- `npm run lint`, `typecheck`, `tokens:check`, `build` limpios.
- Script de comprobación en el navegador o test simple: en `/` no debe existir ningún elemento con `font-family` distinta de Space Grotesk, ni `text-transform: uppercase`, ni más de 5 valores distintos de `font-size` en texto (aceptable desviación por `clamp` en un único display).
- No dejar servidores corriendo en otros puertos (el 3917 lo usa el orquestador; no lo cierres ni lo uses).
- Commit en español **sin líneas de coautoría ni menciones a Claude/IA**, y `git push origin main`.
