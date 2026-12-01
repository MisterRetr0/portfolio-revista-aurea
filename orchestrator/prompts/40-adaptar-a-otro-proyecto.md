# Adaptar el sistema a otro proyecto

Objetivo: reutilizar el sistema áureo (tokens, reglas, moods) en `{{otro proyecto}}`.

Pasos:
1. Copia `orchestrator/` (tokens, reglas, prompts) y `src/lib/{tokens,fibonacci,phi,mood}.ts`.
2. Refleja los tokens en el CSS global del nuevo proyecto y añade un script equivalente a `tokens:check`.
3. Sustituye los moods y la paleta si la marca lo exige; conserva phi, Fibonacci y las reglas de movimiento.
4. Revisa cada regla de `rules.json`: marca cuáles aplican, cuáles se modifican y cuáles sobran.
5. Mantén la política de modelos: Opus decide, Sonnet implementa, Haiku tareas mecánicas.

Entrega: lista de archivos copiados, reglas modificadas con justificación y riesgos.
