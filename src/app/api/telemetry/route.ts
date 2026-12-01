import { z } from "zod";
import { MOODS } from "@/types";
import { clientIp, getSalt, hashIp } from "@/lib/hash";
import { getTelemetryStore, type TelemetryEvent } from "@/lib/telemetry-store";

export const runtime = "nodejs";

const MAX_BYTES = 2048;

const eventSchema = z.object({
  type: z.enum(["view", "section", "mood_change", "project_open", "dwell"]),
  path: z.string().max(200),
  section: z.string().max(60).optional(),
  project: z.string().max(60).optional(),
  mood: z.enum(MOODS as unknown as [string, ...string[]]).optional(),
  ms: z.number().int().min(0).max(3_600_000).optional(),
});

/** Acepta un lote { sid, events[] } (máx. 20) o un evento suelto con sid. */
const batchSchema = z.object({
  sid: z.string().min(1).max(64),
  events: z.array(eventSchema).min(1).max(20),
});
const singleSchema = eventSchema.extend({ sid: z.string().min(1).max(64) });

export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > MAX_BYTES || new TextEncoder().encode(raw).length > MAX_BYTES) {
    return new Response(null, { status: 413 });
  }
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }

  let sid: string;
  let events: z.infer<typeof eventSchema>[];
  const batch = batchSchema.safeParse(json);
  if (batch.success) {
    ({ sid, events } = batch.data);
  } else {
    const single = singleSchema.safeParse(json);
    if (!single.success) return new Response(null, { status: 400 });
    const { sid: s, ...ev } = single.data;
    sid = s;
    events = [ev];
  }

  // El hash de IP solo se calcula para poder deduplicar de forma opcional; nunca se guarda la IP.
  void hashIp(clientIp(req.headers), getSalt());
  const at = Date.now();
  const stored: TelemetryEvent[] = events.map((e) => ({
    ...e,
    mood: e.mood as TelemetryEvent["mood"],
    sid,
    at,
  }));
  await getTelemetryStore().add(stored);
  return new Response(null, { status: 204 });
}
