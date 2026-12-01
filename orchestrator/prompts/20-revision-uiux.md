# Revisión UI/UX

Revisa `{{ruta o componente}}` contra `orchestrator/rules.json`.

Checklist:
1. Layout: ¿61.8/38.2? ¿espaciado Fibonacci? ¿breakpoints correctos?
2. Tipografía: máx. 3 familias, cada una solo en su rol (Anton titulares, Instrument Serif acentos, Space Grotesk texto); nueve tamaños; sin mayúsculas fuera de Anton, la barra y los metadatos.
3. Movimiento: solo transform/opacity; un único ticker de scroll; reduced-motion.
4. Color: contraste AA en amber-day, liminal-green y jazz-night; neón solo como acento.
5. Foto: marcos 1:1.618, sujeto en intersección áurea.
6. Accesibilidad: foco, teclado, landmarks, `details`/`dialog` nativos.
7. Datos: ningún dato inventado; pendientes como `[[POR CONFIRMAR: …]]`.

Formato: tabla `regla (id) | cumple | hallazgo | arreglo propuesto`. Prioriza por impacto y no cambies código sin aprobación.
