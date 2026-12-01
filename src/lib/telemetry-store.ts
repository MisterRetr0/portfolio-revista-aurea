import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { Mood, TelemetryType } from "@/types";

export interface TelemetryEvent {
  type: TelemetryType;
  path: string;
  section?: string;
  project?: string;
  mood?: Mood;
  ms?: number;
  sid: string;
  at: number;
}

export interface TelemetrySummary {
  since: string;
  totals: { views: number; sessions: number };
  topSections: { section: string; count: number }[];
  topProjects: { project: string; count: number }[];
  moods: Record<Mood, number>;
  avgDwellMs: number;
}

/** Interfaz lista para cambiar a Vercel KV / Upstash / Postgres. */
export interface TelemetryStore {
  add(events: TelemetryEvent[]): Promise<void>;
  summary(): Promise<TelemetrySummary>;
}

const MAX_EVENTS = 5000;

function top(map: Map<string, number>, n = 8): [string, number][] {
  return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
}

/** Adaptador en memoria (+ volcado JSONL opcional en .data/ solo en desarrollo). */
export class MemoryTelemetryStore implements TelemetryStore {
  private events: TelemetryEvent[] = [];
  private since = new Date().toISOString();

  async add(events: TelemetryEvent[]): Promise<void> {
    this.events.push(...events);
    if (this.events.length > MAX_EVENTS) this.events.splice(0, this.events.length - MAX_EVENTS);
    if (process.env.NODE_ENV === "development") {
      try {
        const dir = path.join(process.cwd(), ".data");
        await mkdir(dir, { recursive: true });
        await appendFile(path.join(dir, "telemetry.jsonl"), events.map((e) => JSON.stringify(e)).join("\n") + "\n");
      } catch {
        /* el volcado es opcional */
      }
    }
  }

  async summary(): Promise<TelemetrySummary> {
    const sessions = new Set<string>();
    const sections = new Map<string, number>();
    const projects = new Map<string, number>();
    const moods: Record<Mood, number> = { "amber-day": 0, "liminal-green": 0, "jazz-night": 0 };
    let views = 0;
    let dwellTotal = 0;
    let dwellCount = 0;
    for (const e of this.events) {
      sessions.add(e.sid);
      if (e.type === "view") views++;
      if (e.type === "section" && e.section) sections.set(e.section, (sections.get(e.section) ?? 0) + 1);
      if (e.type === "project_open" && e.project) projects.set(e.project, (projects.get(e.project) ?? 0) + 1);
      if ((e.type === "mood_change" || e.type === "view") && e.mood) moods[e.mood]++;
      if (e.type === "dwell" && typeof e.ms === "number") {
        dwellTotal += e.ms;
        dwellCount++;
      }
    }
    return {
      since: this.since,
      totals: { views, sessions: sessions.size },
      topSections: top(sections).map(([section, count]) => ({ section, count })),
      topProjects: top(projects).map(([project, count]) => ({ project, count })),
      moods,
      avgDwellMs: dwellCount ? Math.round(dwellTotal / dwellCount) : 0,
    };
  }
}

/*
 * STUB de producción (ejemplo con Upstash Redis / Vercel KV):
 *
 * class KvTelemetryStore implements TelemetryStore {
 *   async add(events) { await kv.lpush("aurea:events", ...events.map((e) => JSON.stringify(e))); }
 *   async summary() { const raw = await kv.lrange("aurea:events", 0, 4999); ...misma agregación... }
 * }
 *
 * Cambia `getTelemetryStore()` para devolverlo cuando existan KV_REST_API_URL / KV_REST_API_TOKEN.
 */

const globalStore = globalThis as unknown as { __aureaTelemetry?: TelemetryStore };

export function getTelemetryStore(): TelemetryStore {
  globalStore.__aureaTelemetry ??= new MemoryTelemetryStore();
  return globalStore.__aureaTelemetry;
}
