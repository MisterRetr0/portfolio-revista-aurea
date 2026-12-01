# Rendimiento 120+ FPS

1. Animar solo `transform` y `opacity`. Nunca `box-shadow`, `filter`, `width/height/top/left`. `will-change` solo durante la animación.
2. Un único bucle `requestAnimationFrame` (`src/lib/raf.ts`) con delta time; se pausa con `document.hidden` y fuera de viewport (IntersectionObserver).
3. `AmbientCanvas`: Canvas 2D con ≤ 34 nodos; `devicePixelRatio` ≤ 2; con `hardwareConcurrency <= 4` o `deviceMemory <= 4`: 13 nodos y 30 fps máx. Con `prefers-reduced-motion`: un frame estático.
4. Revelado con IntersectionObserver y clases CSS (`RevealController`); sin listeners de scroll.
5. Servidor primero: solo hidratan MoodProvider/MoodDial, AmbientCanvas, ChapterNav, ProjectsBoard, ContactForm, telemetría y utilidades mínimas. Grano usa CSS.
6. Fuentes con `display: swap` y subconjunto latin. Imágenes con `next/image`. Objetivo de JS de primera carga < 120 KB gz.
7. `contain: layout paint` en tarjetas y marcos; `content-visibility: auto` en pliegos inferiores (`.below-fold`).

## Medición
`npm run build` muestra First Load JS por ruta. Para FPS usa el panel Performance de Chrome en un móvil real; `lighthouse.yml` (manual) genera informes.
