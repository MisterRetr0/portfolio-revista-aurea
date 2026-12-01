import type { Framing } from "@/types";
import { SPIRAL_EYE } from "./spiral";

export type Guide = "grid" | "perspective" | "spiral";

export interface FramingPreset {
  label: string;
  /** Punto de sujeto recomendado, en % del marco. */
  subject: { x: number; y: number };
  /** Zona de aire sombreada, en % del marco. */
  air: { x: number; y: number; w: number; h: number };
  caption: string;
  /** Guía recomendada del encuadre. */
  guide: Guide;
  /** Rotación de la espiral (0 a 3); solo cuando guide es "spiral". */
  rot: 0 | 1 | 2 | 3;
}

/** Punto de interés del encuadre, en % del marco, según su guía (centro de la espiral, punto de fuga o intersección φ). */
export function subjectOf(p: FramingPreset): { x: number; y: number } {
  if (p.guide === "perspective") return { x: 50, y: 50 };
  if (p.guide === "spiral") return SPIRAL_EYE[p.rot];
  return { x: 61.8, y: 38.2 };
}

export const FRAMINGS: Record<Framing, FramingPreset> = {
  frente: {
    label: "Frente",
    subject: { x: 50, y: 38.2 },
    air: { x: 30, y: 0, w: 40, h: 22 },
    caption: "Frente: ojos sobre la línea del 38.2 %, hombros simétricos y aire sobre la cabeza.",
    guide: "perspective",
    rot: 0,
  },
  perfil: {
    label: "Perfil",
    subject: { x: 38.2, y: 42 },
    air: { x: 61.8, y: 0, w: 38.2, h: 100 },
    caption: "Perfil: sujeto en el tercio áureo izquierdo; la mirada va hacia el 61.8 % libre.",
    guide: "grid",
    rot: 0,
  },
  lejos: {
    label: "Lejos",
    subject: { x: 61.8, y: 61.8 },
    air: { x: 0, y: 0, w: 55, h: 100 },
    caption: "Lejos: figura pequeña en la intersección inferior derecha; el entorno ocupa el 61.8 %.",
    guide: "spiral",
    rot: 0,
  },
  cenital: {
    label: "Cenital",
    subject: { x: 38.2, y: 38.2 },
    air: { x: 55, y: 55, w: 45, h: 45 },
    caption: "Cenital: cámara a plomo; el objeto en la intersección superior izquierda y la mesa despejada en diagonal.",
    guide: "spiral",
    rot: 3,
  },
  contrapicado: {
    label: "Contrapicado",
    subject: { x: 61.8, y: 68 },
    air: { x: 0, y: 0, w: 100, h: 38.2 },
    caption: "Contrapicado: cámara baja; sujeto en la intersección derecha con cielo en el 38.2 % superior.",
    guide: "perspective",
    rot: 0,
  },
  detalle: {
    label: "Detalle",
    subject: { x: 61.8, y: 38.2 },
    air: { x: 0, y: 0, w: 38.2, h: 100 },
    caption: "Detalle: plano cerrado sobre la intersección superior derecha; el borde izquierdo respira.",
    guide: "grid",
    rot: 0,
  },
};

export const FRAMING_ORDER: Framing[] = ["frente", "perfil", "lejos", "cenital", "contrapicado", "detalle"];
