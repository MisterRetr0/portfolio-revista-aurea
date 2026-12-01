# Rendimiento 120+ FPS

1. Animar solo `transform` y `opacity`. Nunca `box-shadow`, `filter`, `width/height/top/left`. `will-change` solo durante la animación.
2. Todo el movimiento de scroll usa un único ticker (GSAP + ScrollTrigger + Lenis), cargado con `import()` dinámico tras la hidratación; el resto es CSS con `transform` y `opacity`.
3. La red de líneas de la portada es un SVG estático de 21 nodos; no hay canvas. El grano de película se mueve con `transform` en `steps(4)`.
4. Revelado con IntersectionObserver y clases CSS (`RevealController`); sin listeners de scroll.
5. Servidor primero: solo hidratan MoodProvider/MoodSelector, SiteNav, MotionRoot, ProjectsBoard, ContactForm, telemetría y utilidades mínimas. Grano usa CSS.
6. Fuentes con `display: swap` y subconjunto latin. Imágenes con `next/image`. Objetivo de JS de primera carga < 120 KB gz.
7. `contain: layout paint` en tarjetas y marcos; `content-visibility: auto` en pliegos inferiores (`.below-fold`).

## Medición
`npm run build` muestra First Load JS por ruta. Para FPS usa el panel Performance de Chrome en un móvil real; `lighthouse.yml` (manual) genera informes.
