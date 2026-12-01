# Brief de rediseño v3 — revista ilustrada y moody (Opus)

Sustituye las secciones 1–3 de `BRIEF_REDISENO_V2.md`. La sección 4 de v2 (textos en primera persona, sin eslóganes) **sigue vigente** y ya está aplicada en el árbol de trabajo.

## Referencias de Camilo (solo inspiración, nada se copia)
- Portada de cómic de los años 30 en dos tintas: papel crema, tinta negra y naranja-rojo, trama de medios tonos.
- Siluetas planas tipo pantalla LCD y personajes de manguera de goma (rubber hose) con guantes y zapatones.
- Tres clubs de jazz pintados: uno verde ácido con humo, otro azul ultramar con lámparas globo amarillas y otro rojo fuego. Siluetas oscuras y luz puntual.
- Espacio liminal: una puerta blanca sola en un prado verde bajo un cielo azul intenso.
- Maqueta propia: cabecera "REVISTA ÁUREA" en serif grande, nombre en máquina de escribir, titular condensado en mayúsculas y el granito caminando con sombrero.
- Barra de navegación de 1x.tech/neo: transparente sobre la portada, marca a la izquierda, enlaces centrados en mayúsculas pequeñas, una acción a la derecha.

**Regla legal y de estilo:** no reproducir personajes, logotipos, rotulación ni composiciones de Cuphead, Mr. Game & Watch ni de ninguna obra. Se toma el *género* (rubber hose de los 30, impresión en dos tintas, silueta LCD, club de jazz pintado) y se dibuja todo original. No copiar al repo las imágenes de referencia.

## 1. Estructura: una revista que se lee hacia abajo
- **Eliminar la barra lateral numerada y la barra inferior móvil.** Un solo scroll vertical.
- **Barra superior fija** (`SiteNav`):
  - Izquierda: monograma "CJ" en Playfair Display 900. Enlaza a `#portada`.
  - Centro: `Camino`, `Proyectos`, `Herramientas`, `Contacto`, en Space Grotesk 500, 13px, **mayúsculas con tracking 0.08em**. Es el único lugar del sitio con mayúsculas en Space Grotesk. El activo en opacidad 1 y el resto en 0.62, con transición de opacidad. El activo se detecta con IntersectionObserver.
  - Derecha: selector de mood mínimo (`Día Niebla Noche`, tres botones de texto con el activo subrayado) y la acción `ESCRÍBEME` hacia `#contacto`.
  - Sobre la portada, transparente y con el color de texto del mood. Tras 48px de scroll, fondo sólido `--bg` al 92 % con una transición solo de `opacity` en una capa de fondo (sin `backdrop-filter`) y un filete inferior de 1px.
  - Móvil (<768px): monograma a la izquierda y botón `MENÚ` a la derecha que abre una capa a pantalla completa con los enlaces en Anton grande, el selector de mood y el enlace de contacto. Usar `<dialog>` o `aria-expanded`, con foco atrapado y cierre con Esc.
- Secciones en este orden: Portada → Camino → Proyectos → Herramientas → Contacto → Colofón.

## 2. Tipografía: cuatro fuentes, cada una con un único trabajo
Camilo quiere la mezcla de su maqueta, pero ordenada. **Cada familia tiene exactamente un rol** y no aparece fuera de él:

| Familia | Único uso | Tamaños |
|---|---|---|
| **Playfair Display** 900 (`next/font`) | Cabecera "REVISTA ÁUREA", monograma CJ y número grande de cada proyecto | `--fs-mast` clamp(52px, 11vw, 160px) y `--fs-num` 96px |
| **Anton** | Titulares: titular de portada y título de sección y de proyecto, siempre en mayúsculas | `--fs-display` clamp(64px, 13vw, 184px) y `--fs-head` clamp(40px, 6vw, 72px) |
| **Special Elite** | Solo líneas de firma: nombre sobre el titular, línea de edición ("Nº 01 — Diciembre 2026 — Pereira"), fechas de la línea de tiempo | `--fs-byline` 18px |
| **Space Grotesk** 400/500/700 | Todo lo demás: texto, entradilla, navegación, formularios, datos | `--fs-lead` 24px, `--fs-body` 18px (lh 1.6) y `--fs-small` 14px |

- Eliminar Inter y JetBrains Mono del proyecto, de los tokens, de `rules.json` y de los docs. `tokens:check` valida los nuevos tokens. Regla nueva en `rules.json`: "Cada familia tipográfica tiene un único rol; prohibido usarla fuera de él".
- Ningún `font-size` fuera de esas 9 variables. Sin mayúsculas en Space Grotesk salvo en la barra. Sin eyebrows, sin chips y sin cadenas con "·" (sigue vigente v2).

## 3. Color: tres moods sacados de las referencias
Todo con variables en `[data-mood]`. Comprobar contraste AA del texto (`--ink` sobre `--bg`, y `--accent` sobre `--bg` cuando sea texto de enlace) con un script o con cálculo en el informe. Si un valor no pasa, se ajusta la luminosidad, no el tono.

**Día, "Imprenta"** (portada de cómic en dos tintas):
`--bg #EADBB8`, `--bg-2 #DDC79A`, `--ink #17110D`, `--accent #C9421C` (naranja-rojo de imprenta), `--accent-2 #E9873A`, `--glow transparent`. Textura: trama de puntos (SVG `pattern`) al 6 % y grano de papel. Ilustraciones en tinta negra con relleno crema y una sola tinta de acento.

**Niebla, "Club verde"** (humo verde ácido y paisaje liminal):
`--bg #07130B`, `--bg-2 #0F2616`, `--ink #E4EFD6`, `--accent #7BE35A`, `--accent-2 #2E7D3A`, `--glow #4CD13A`. Humo con 2 o 3 gradientes radiales estáticos verdes, uno de ellos con `opacity` animada a 8s. Siluetas en casi negro `#040A06`.

**Noche, "Club azul"** (ultramar con lámparas globo amarillas):
`--bg #060A24`, `--bg-2 #101C5C`, `--ink #E8ECFF`, `--accent #FFC93C` (lámpara), `--accent-2 #C23A2B` (rojo del club, solo en detalles), `--glow #FFC93C`. Lámparas globo como círculos SVG amarillos con halo radial, colgando arriba de la portada y de Contacto. El halo late con `opacity` a 6s.

Grano, la puerta y las lámparas cambian de color solo con variables: cero JavaScript por mood más allá del atributo.

## 4. Ilustración original
- **Grano v2** (`character/Grano.tsx`, SVG en línea de 10 KB como máximo): grano de café rubber hose, más expresivo, como en la maqueta de Camilo.
  - Cuerpo ovalado con la hendidura del grano y ojos "pie-cut" grandes.
  - Sonrisa abierta, mejillas con pecas, sombrero de ala corta con cinta, guantes blancos de 4 dedos y zapatones.
  - Caminando: ciclo de piernas y brazos con `transform: rotate` en grupos SVG, a 987 ms por paso. Además, parpadeo y saludo al pasar el cursor por encima.
  - Línea de tinta de grosor variable (simulada con dos trazos) y sombra elíptica plana bajo los pies.
  - En el mood Noche puede verse como silueta plana con contorno claro (estilo LCD) cambiando `fill`/`stroke` por variables.
  - Nada de taza, pajita ni rasgos de personajes existentes.
- **Puerta liminal** (`illustrations/Door.tsx`): puerta blanca entreabierta en un horizonte de prado. Por la rendija salen unas pocas líneas y nodos finos, que representan las redes neuronales. Va al final de "Camino", como el horizonte. Es estática salvo la luz de la rendija, que anima `opacity`.
- **Red de líneas fina** (como en la maqueta): a la derecha de la portada, detrás de Grano, como grabado. Es un SVG estático de 21 nodos o menos con trazo de 1px a `--ink` y 35 % de opacidad, sin canvas ni animación por fotograma. Se elimina `AmbientCanvas` y su bucle rAF si ya no se usan (o se conserva solo si algo más lo necesita).
- **Lámparas globo y humo**: componentes SVG/CSS ligeros (`Ambience.tsx`) según el mood. Solo `opacity` y `transform`.
- **Indicador de mood** (de la maqueta): pequeño arco tipo manómetro, de 89px como máximo, junto al selector de la barra o en la esquina inferior derecha de la portada. Su aguja rota con `transform` según el mood.

## 5. Composición
- **Portada a pantalla completa:**
  - Arriba, la cabecera "REVISTA ÁUREA" ocupa casi todo el ancho, y debajo la línea de edición en Special Elite.
  - Luego, en retícula 1.618fr / 1fr: a la izquierda el nombre (Special Elite), el titular en Anton ("INGENIERO DE SISTEMAS") y una entradilla de 2–3 líneas en Space Grotesk; a la derecha Grano sobre la red de líneas.
  - Enlace "Ver proyectos ↓".
- **Camino:** línea de tiempo en dos columnas (fecha en Special Elite y texto) y la puerta liminal como cierre.
- **Proyectos:** cada proyecto es un pliego completo.
  - Número enorme en Playfair, título en Anton y entradilla.
  - Línea de stack en `--fs-small` y enlace "Leer el caso".
  - A la derecha, un GoldenFrame con duotono del mood.
  - Pliegos alternos invierten la retícula (1fr / 1.618fr) y se separan con un filete de 1px.
  - El `<dialog>` del caso usa las mismas reglas tipográficas.
- **Herramientas:** texto a dos columnas y dos `<details>` sin cajas (de v2).
- **Contacto:** fondo `--bg-2`, lámparas en Noche, formulario sobrio y un único botón sólido (`--accent`).
- **Revelado:** opacity + translateY de 8px a 377 ms, por pliego.

## 6. Rendimiento y accesibilidad (sin cambios de principio)
- Solo `transform`/`opacity`, sin `backdrop-filter` ni filtros animados, y `prefers-reduced-motion` (Grano quieto y sin halos animados).
- Fuentes con `display: swap` y subconjunto latino. La cabecera y Anton se precargan; Special Elite no.
- JS de primera carga de `/` sin crecer más de 10 KB sobre lo actual (118 KB).

## 7. Verificación y entrega
- `lint`, `typecheck`, `tokens:check` y `build` limpios.
- Comprobación en el navegador o con script: cada familia aparece solo en sus selectores de rol y no hay valores de `font-size` fuera de los 9 tokens. Informe del contraste AA por mood.
- No usar ni cerrar el puerto 3917; probar en otro y cerrarlo al terminar.
- Commit en español **sin coautoría ni menciones a Claude/IA**, `git push origin main` y CI e Imagen en verde.
