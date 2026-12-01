# Claude como orquestador UI/UX

## Idea
Claude actúa como director de arte: decide con tokens y reglas versionadas, y otros modelos implementan.

## Política de modelos
**Opus** para decisiones y orquestación; **Sonnet** para implementación; **Haiku** para tareas mecánicas (renombrados, formateo, sincronizar tokens).

## Piezas
- `orchestrator/design-tokens.json`: fuente única (phi, Fibonacci, tamaños, moods, familias y sus roles).
- `orchestrator/rules.json`: 21 reglas con `{ id, context[], rule, rationale, tokens[] }`.
- `orchestrator/prompts/`: `00` sistema, `10` nuevo componente, `20` revisión, `30` nuevo proyecto, `40` adaptar a otro proyecto.
- `POST /api/ui-orchestrator`: devuelve reglas y tokens por `context` (layout, typography, motion, color, photo, component), con `mood` y `viewport` opcionales. Es 100 % determinista.

## Flujo
1. Pega `00-sistema-orquestador.md` como instrucción de sistema.
2. Pide una decisión adjuntando la salida de `/api/ui-orchestrator` para el contexto.
3. Entrega la decisión a Sonnet con el prompt `10` o `30`.
4. Revisa el resultado con `20`.
5. Ejecuta `npm run lint`, `npm run build` y `npm run tokens:check`.

## Hook opcional
`src/lib/ask-claude.ts` expone `askClaude()` (modelo por defecto `claude-sonnet-5-5`, requiere `ANTHROPIC_API_KEY`). No se invoca por defecto; conéctalo tú en la ruta si lo necesitas.

## Ejemplo
```bash
curl -X POST http://localhost:3000/api/ui-orchestrator \
  -H 'content-type: application/json' \
  -d '{"context":"motion","mood":"jazz-night","viewport":"mobile"}'
```
