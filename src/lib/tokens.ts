import raw from "../../orchestrator/design-tokens.json";
import type { Mood } from "@/types";

export interface MoodTokens {
  name: string;
  bg: string;
  ink: string;
  accent: string;
  accent2: string;
  accent3?: string;
  accentText?: string;
  use: string;
}

export interface DesignTokens {
  phi: number;
  fibonacci: number[];
  goldenSplit: { major: number; minor: number };
  typeScale: { base: number; steps: Record<string, string> };
  durationsMs: number[];
  staggerMs: number[];
  breakpoints: Record<"sm" | "md" | "lg" | "xl", number>;
  fonts: Record<"display" | "text" | "mono" | "accent", string>;
  moods: Record<Mood, MoodTokens>;
}

/** Fuente única de tokens: orchestrator/design-tokens.json (globals.css refleja los mismos valores). */
export const tokens = raw as unknown as DesignTokens;
