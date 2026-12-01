import rulesJson from "../../orchestrator/rules.json";
import { tokens } from "@/lib/tokens";

export type UiContext = "layout" | "typography" | "motion" | "color" | "photo" | "component";

export interface UiRule {
  id: string;
  context: UiContext[];
  rule: string;
  rationale: string;
  tokens: string[];
}

export const allRules = (rulesJson as { rules: UiRule[] }).rules;

export function rulesFor(context: UiContext): UiRule[] {
  return allRules.filter((r) => r.context.includes(context));
}

export function tokensFor(rules: UiRule[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const source = tokens as unknown as Record<string, unknown>;
  for (const r of rules) for (const t of r.tokens) if (t in source) out[t] = source[t];
  return out;
}
