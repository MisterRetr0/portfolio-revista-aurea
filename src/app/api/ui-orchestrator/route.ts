import { NextResponse } from "next/server";
import { z } from "zod";
import { MOODS } from "@/types";
import { rulesFor, tokensFor } from "@/lib/rules";
import { tokens } from "@/lib/tokens";
import type { Mood } from "@/types";

export const runtime = "nodejs";

const bodySchema = z.object({
  context: z.enum(["layout", "typography", "motion", "color", "photo", "component"]),
  mood: z.enum(MOODS as unknown as [string, ...string[]]).optional(),
  viewport: z.enum(["mobile", "tablet", "laptop"]).optional(),
  question: z.string().max(500).optional(),
});

const VIEWPORT_HINTS = {
  mobile: "Una columna, barra inferior con 5 chapas, objetivos táctiles ≥ 44px.",
  tablet: "Pliego 61.8/38.2 desde 610px; índice lateral aún oculto.",
  laptop: "Índice lateral vertical con folios desde 987px; pliegos invertibles.",
} as const;

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "Cuerpo inválido" }, { status: 400 });
  const { context, mood, viewport, question } = parsed.data;

  const rules = rulesFor(context);
  // Respuesta 100% determinista desde reglas y tokens. askClaude() (lib/ask-claude.ts) NO se invoca aquí.
  return NextResponse.json({
    context,
    rules,
    tokens: tokensFor(rules),
    ...(mood ? { mood: { id: mood, ...tokens.moods[mood as Mood] } } : {}),
    ...(viewport ? { viewportHint: VIEWPORT_HINTS[viewport] } : {}),
    ...(question ? { question, note: "Sin LLM: respuesta determinista desde orchestrator/rules.json." } : {}),
    source: "rules",
  });
}
