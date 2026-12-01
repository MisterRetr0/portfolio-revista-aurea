# Addendum v3: concepto "Una noche en el Club Áureo" (Opus)

Manda sobre `BRIEF_REDISENO_V3.md` en tipografía, color, animación y elementos de interfaz. Lo que no se toque aquí sigue igual: estructura, navbar tipo 1x, textos en primera persona y una sola página con scroll.

## Concepto
La revista es una sola noche en un club de jazz de los años 30 en el Eje Cafetero. El lector baja con el scroll como quien entra al club, y cada sección es un número del programa de esa noche. Grano es el anfitrión: camina por la página al ritmo del scroll. El final de "Camino" abre una puerta liminal hacia un prado (el horizonte de la neurociencia). Contacto es la última llamada, con luz roja.

Referencias analizadas y qué se toma de cada una (sin copiar nada):
- **propagande.studio**: cabecera enorme a todo el ancho, grano de película sobre todo el sitio, metadatos pequeños en las esquinas y una indicación de scroll.
- **tovmach.com**: GSAP + ScrollTrigger, titulares condensados enormes que entran por líneas, cintas de texto en marquesina ligeramente giradas, una palabra en serif itálica dentro del titular condensado y un contador de sección.
- **bessinski.netlify.app**: imágenes en duotono monocromo del color del mood y Anton para títulos con metadatos pequeños debajo.

## 1. Tipografía: máximo 3 familias
| Familia | Rol | Notas |
|---|---|---|
| **Anton** | Titulares y cabecera | Siempre en mayúsculas. **Las tildes en mayúscula (Á, É, Í, Ó, Ú, Ñ) no pueden recortarse**: line-height mínimo de 1.0, padding-top de 0.08em en los contenedores con `overflow: hidden` de los efectos de máscara, y probar "REVISTA ÁUREA", "ÚLTIMA LLAMADA", "CAMIÑO" (solo como prueba) y "AUTOMATIZACIÓN". |
| **Instrument Serif** (normal e itálica) | Acentos editoriales: una palabra en itálica dentro de un titular de Anton (p. ej. "PROYECTOS *de una noche*"), firma del nombre, línea de edición, fechas de la línea de tiempo y números grandes de proyecto | Sustituye a Playfair y a Special Elite. |
| **Space Grotesk** | Texto, entradillas, navegación, formularios y metadatos de esquina | Mayúsculas pequeñas solo en la barra y en los metadatos de esquina (13px, tracking 0.06em). |

Se eliminan Playfair Display y Special Elite. Hay que actualizar tokens, `rules.json` ("máximo 3 familias, cada una con su rol"), `tokens:check` y docs. Tamaños: los 9 tokens de v3, renombrados según su rol.

## 2. Paleta ponderada (medida en las imágenes de referencia)
Pesos medidos por proporción de píxeles. Úsalos tal cual, salvo ajustes de luminosidad para cumplir AA en texto.

**Día, "Imprenta"** (portada de cómic): `--bg #F2EDD4` (34 %), `--bg-2 #CEC2AC` (12 %), `--ink #1E1916` (21 %), `--accent #F17237` (17 %), `--accent-2 #BC5F35` (13 %). Para texto naranja sobre papel, oscurecer a `#B4471C` si no llega a AA.

**Niebla, "Club verde"**: `--bg #0B0F05` (24 %), `--bg-2 #1B3907` (23 %), `--mid #275A0A` (15 %), `--accent #44A718` (15 %), `--glow #76DB6B` (9 %), `--ink #E4EFD6`. Enlaces en `--glow`.

**Noche, "Club azul"**: `--bg #070808` (25 %), `--bg-2 #1F1F2B` (14 %), `--mid #343C55` (20 %), `--petrol #256C89` (19 %), `--lamp #F2C230` (lámparas, poca área pero el foco visual), `--ink #E6E8EE`, `--accent #F2C230`.

**Fijos en todos los moods:**
- **Club rojo**, solo para Contacto ("última llamada") y para el destello al pasar el cursor por los números de proyecto: `#13070E`, `#45151A`, `#B64B2F` y el dorado `#CEA94C`.
- **Prado liminal**, solo dentro de la escena de la puerta: cielo `#0651B4` y `#023887`, prado `#1F743B` y `#0F5320`, puerta `#F4F1E8`.

Proporción de uso por pantalla: unos 60 % `--bg`, 30 % `--bg-2`/`--mid` y el acento como máximo en un 10 %.

## 3. Trazos y acentos visuales
- **Línea de tinta rubber hose**: todos los SVG (Grano, puerta, lámparas, red) con trazo de grosor variable, dibujado como formas rellenas y no como `stroke` uniforme. Terminales redondeados.
- **"Line boil" de los dibujos animados de los 30**: Grano y las lámparas tienen 3 variantes ligeras del contorno que alternan con `opacity` a 8 fps. Es CSS `steps()`, sin filtros.
- **Desregistro de imprenta**: copia del contorno en `--accent` desplazada 2px. En Día es más visible; en los moods oscuros, sutil.
- **Trama de medios tonos** en las sombras (SVG `pattern`) y **grano de película** global: una textura de ruido pequeña sobre todo el sitio, movida con `transform` en `steps(4)` a 12 fps, con opacidad del 5–8 %.
- **Rayos de sol tipo cartel** detrás de Grano en Día, girando muy lento con `transform`.
- **Subrayado dibujado a mano** en enlaces al pasar el cursor: un trazo SVG que se revela con `scaleX` desde la izquierda.
- **Cursor de guante blanco** (Grano) en dispositivos con puntero fino. Sigue al ratón con `transform` y lerp, se agranda sobre enlaces y no aparece en táctil.

## 4. Animación (GSAP + ScrollTrigger permitidos, más Lenis para el scroll suave)
- Dependencias: `gsap` (licencia gratuita, incluye ScrollTrigger) y `lenis`. Cárgalas solo en componentes cliente. El presupuesto de JS de `/` sube como máximo a 175 KB de First Load. Todo con `transform`/`opacity`.
- **Intro de iris** como en los dibujos animados: al cargar, un círculo se abre desde negro sobre la cabecera (un SVG con agujero escalado por `transform`), una sola vez por sesión. Se salta con `prefers-reduced-motion`.
- **Titulares por líneas**: cada línea de Anton sube desde una máscara (`yPercent`) con 55 ms entre líneas al entrar en pantalla.
- **Marquesina girada −2°** entre Portada y Camino, y otra entre Proyectos y Herramientas. Una frase real repetida (p. ej. "Ingeniería de sistemas desde el Eje Cafetero"), en Anton, con el contorno en `--accent`. La velocidad y la dirección dependen de la velocidad del scroll.
- **Grano camina con el scroll**: el ciclo de pasos avanza con el progreso del scroll y Grano se queda en una esquina de Camino mientras se lee. Al llegar a la puerta, entra por ella.
- **La puerta se abre** con el scroll: `rotateY` con perspectiva, la luz del prado entra por la rendija y las líneas neuronales aparecen con máscaras `scaleX`.
- **Proyectos**: cada pliego tiene una imagen en duotono del mood con parallax ligero (`yPercent` ±8). El número en Instrument Serif gira hacia el rojo del club al pasar el cursor, y el título hace un pequeño desplazamiento de desregistro.
- **Lámparas** en Noche: se balancean (`rotate` ±3°) con la velocidad del scroll y su halo late.
- **Contador de sección** en la esquina inferior derecha ("02 / 06", en Instrument Serif) y "(Scroll)" en la esquina inferior izquierda, como metadatos de esquina.
- Con `prefers-reduced-motion`: sin Lenis, sin iris, sin boil ni marquesinas en movimiento; todo visible desde el inicio.

## 5. Prohibido (tics de UI hecha con IA)
Badges, chips, pills, puntos de estado, etiquetas "Nuevo", tarjetas con borde y sombra, iconos dentro de círculos, gradientes tipo blob o aurora, glassmorphism, emojis, barras de progreso decorativas, rótulos pequeños sobre los títulos (eyebrows), cadenas con "·" y frases de eslogan. Si algo necesita estado (p. ej. el proyecto en proceso), se escribe en una frase.

## 6. Entrega
Lo mismo que en v3 §7, añadiendo:
- prueba visual de tildes en mayúscula sin recorte;
- First Load de `/` reportado;
- comprobación de que, con `prefers-reduced-motion`, todo el contenido es visible.

Commit sin coautoría, push y workflows en verde.
