import type { UiRule } from "@/lib/rules";

export const DEFAULT_CLAUDE_MODEL = "claude-sonnet-5-5";

/**
 * Hook documentado (NO se llama por defecto).
 * Si defines ANTHROPIC_API_KEY y decides invocarlo desde /api/ui-orchestrator,
 * envía la pregunta junto con las reglas aplicables y devuelve la respuesta de Claude.
 * Política de modelos: Opus decide y orquesta; Sonnet implementa; Haiku para tareas mecánicas.
 */
export async function askClaude(question: string, rules: UiRule[], model = DEFAULT_CLAUDE_MODEL): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY no está definida");
  const system =
    "Eres director de arte UI/UX. Decide solo con estas reglas y tokens; responde breve y en español.\n" +
    rules.map((r) => `- [${r.id}] ${r.rule}`).join("\n");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({ model, max_tokens: 600, system, messages: [{ role: "user", content: question }] }),
  });
  if (!res.ok) throw new Error(`Anthropic API ${res.status}`);
  const data = (await res.json()) as { content?: { type: string; text?: string }[] };
  return data.content?.find((c) => c.type === "text")?.text ?? "";
}
