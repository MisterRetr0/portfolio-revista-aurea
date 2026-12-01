# Composición áurea: cuadrícula φ, perspectiva central y espiral (Opus)

Complementa `BRIEF_REDISENO_V3_ADDENDUM.md`. Referencias de Camilo (fotogramas de cine y fotografía analizados con guías, y el artículo "Exploring the golden ratio in film and photography" de Purpose Studios) con tres herramientas de composición. La proporción áurea tiene que **notarse en cómo está colocado todo**, no dibujarse como adorno.

## 1. Cuadrícula φ (en lugar de tercios)
- Líneas al 38.2 % y 61.8 % en ambos ejes de cada pliego a pantalla completa. Los puntos de interés van en sus cuatro intersecciones.
- **Portada:**
  - La línea base del titular Anton cae en la horizontal del 61.8 %.
  - Los ojos de Grano, en la intersección derecha superior (61.8 %, 38.2 %).
  - La cabecera "REVISTA ÁUREA" ocupa la franja superior del 0–38.2 %.
- **Proyectos:** el sujeto de cada imagen y el número grande ocupan intersecciones opuestas, en diagonal, para equilibrar el pliego.
- Utilidad `src/lib/phi.ts` con `PHI`, `phiSplit(n)` y `phiPoints(w, h)`, más clases CSS `.phi-grid` (columnas 1.618fr / 1fr y filas equivalentes en pliegos de `100svh`).

## 2. Perspectiva central (pasillo liminal)
- **Escena nueva entre Camino y la puerta:** un **pasillo liminal en perspectiva de un punto**, simétrico, con el punto de fuga exactamente en el centro.
  - Paredes, techo y suelo como planos SVG con líneas de fuga.
  - Lámparas de techo que se repiten hacia el fondo.
  - Puertas laterales cerradas.
  - Al fondo, en el punto de fuga, la **puerta blanca**.
- Con el scroll se avanza por el pasillo: la escena escala con `transform: scale()` hacia el punto de fuga, por capas con parallax (las lámparas cercanas pasan más rápido). Al llegar, la puerta ocupa la pantalla, se abre con `rotateY` y aparece el prado liminal con las líneas neuronales.
- Grano camina por el centro del pasillo, de espaldas, hacia la puerta.
- Colores del pasillo: los del mood activo. El prado, siempre con su paleta fija.
- Es la pieza estrella: pin con ScrollTrigger de unos 2–3 altos de pantalla en escritorio y de 1.5 en móvil. Con `prefers-reduced-motion` se muestra quieta, con la puerta abierta.

## 3. Espiral áurea
- **GoldenFrame** ofrece tres guías: `grid` (cuadrícula φ), `perspective` (líneas de fuga al centro) y `spiral` (espiral con sus rectángulos, orientable en 4 rotaciones). El placeholder dibuja la guía en trazo fino de `--accent` e indica el punto del sujeto. Con foto real, la guía se oculta.
- Los encuadres existentes (frente, perfil, lejos, cenital, contrapicado y detalle) traen asignada su guía recomendada:
  - frente → perspectiva
  - perfil → cuadrícula
  - lejos (paisaje cafetero) → espiral
  - cenital → espiral
  - contrapicado → perspectiva
  - detalle → cuadrícula
- **Pliegos de proyecto:** la imagen va en un rectángulo áureo (1.618:1) y su punto focal en el centro de la espiral.
- **Modo guía oculto:** con `?guias=1` en la URL, una capa encima de toda la página muestra la cuadrícula φ y la espiral de cada pliego, en trazo fino y sin interacción, para comprobar y enseñar la composición. Va en un componente cliente aparte que se carga con `dynamic()` y no pesa si no se usa.

## 4. Verificación
Capturas en 1440×900 y 390×844 con `?guias=1`, que muestren que el titular, Grano, los números de proyecto y el punto de fuga del pasillo caen en sus líneas. Indica en el informe las coordenadas medidas (porcentaje del viewport) de esos elementos y su desviación respecto a 38.2/61.8/50 %.
