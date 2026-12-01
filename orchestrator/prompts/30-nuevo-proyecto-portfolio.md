# Añadir o actualizar un proyecto del portafolio

Edita solo `src/content/projects.ts` (tipo `ProjectCase` en `src/types/index.ts`).

Datos que debes pedirme, uno por uno, antes de escribir:
- contexto/problema, rol, enfoque/arquitectura, stack, estado y aprendizajes;
- encuadre del marco (`frente|perfil|lejos|cenital|contrapicado|detalle`);
- para un proyecto en proceso: `status: "en-proceso"`, `stage`, `progress` (0..1) y `stages`.

Reglas:
- No inventes cifras, clientes ni resultados. Lo que falte: `[[POR CONFIRMAR: …]]`.
- No publiques nombres de clientes, IPs, credenciales ni teléfonos.
- Si el proyecto es de un cliente, añade una nota: "confirmar con el cliente qué se puede publicar".
Salida: diff de `projects.ts` y lista de pendientes por confirmar.
