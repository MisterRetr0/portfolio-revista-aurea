# Nuevo componente

Contexto: proyecto "Revista Áurea" (Next.js 15, CSS Modules, sin librerías de animación).

Tarea: crea el componente `{{nombre}}` en `src/components/{{carpeta}}/`.

Requisitos:
- Server Component salvo que necesite estado, efectos o eventos.
- CSS Module con variables: espaciado `--s-*`, tipografía `--fs-*` (nueve tamaños) y familias `--f-*`, colores del mood solo con variables (`--bg`, `--bg-2`, `--ink`, `--accent`, `--accent-text`, `--line`, `--card`).
- Rejilla 1.618fr / 1fr cuando sea un pliego; móvil primero con breakpoints 377/610/987/1597.
- Animaciones solo con `transform` y `opacity`, duraciones 89/144/233/377/610/987 ms, respeta `prefers-reduced-motion`.
- Accesible: foco visible, teclado, roles ARIA correctos, objetivos táctiles ≥ 44px.
- Texto biográfico solo desde `src/content/*.ts`.

Antes de escribir: consulta `POST /api/ui-orchestrator` con el contexto `component` y cita las reglas aplicadas.
Entrega: archivos creados, reglas usadas y verificación en los 3 moods.
