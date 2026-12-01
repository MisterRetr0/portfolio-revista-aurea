export type Mood = "amber-day" | "liminal-green" | "jazz-night";
export const MOODS: readonly Mood[] = ["amber-day", "liminal-green", "jazz-night"] as const;

export type MoodSource = "weather" | "time" | "manual-default";

export interface MoodResponse {
  mood: Mood;
  source: MoodSource;
  weather?: { code: number; isDay: boolean; tempC: number };
  city?: string;
}

export type Framing = "frente" | "perfil" | "lejos" | "cenital" | "contrapicado" | "detalle";
export type Orientation = "vertical" | "horizontal";

export type ProjectId = "chapole" | "logibot" | "agv" | "en-proceso";
export type ProjectStatus = "en-desarrollo" | "completado" | "en-proceso" | "prototipo";

export interface ProjectCase {
  id: ProjectId;
  title: string;
  kicker: string;
  summary: string;
  status: ProjectStatus;
  statusLabel: string;
  stage?: string;
  /** 0..1 */
  progress?: number;
  progressNote?: string;
  context: string;
  role: string;
  roleNote?: string;
  approach: string[];
  stack: string[];
  state: string;
  learnings?: string;
  notes?: string[];
  pending?: string[];
  framing: Framing;
  stages?: string[];
}

export interface PathNode {
  id: string;
  folio: number;
  date: string;
  title: string;
  body: string;
  horizon?: boolean;
}

export interface Capability {
  name: string;
  learning?: boolean;
}

export type TelemetryType = "view" | "section" | "mood_change" | "project_open" | "dwell";
