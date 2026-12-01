import { NextResponse } from "next/server";
import { z } from "zod";
import { allow } from "@/lib/rate-limit";
import { clientIp, getSalt, hashIp } from "@/lib/hash";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  topic: z.enum(["proyecto", "coordinacion", "automatizacion", "analitica", "colaboracion", "otro"]),
  message: z.string().trim().min(21).max(2584),
  website: z.string().max(200).optional(), // honeypot
});

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) },
      { status: 422 },
    );
  }
  const data = parsed.data;

  // Honeypot: simula éxito sin reenviar nada.
  if (data.website && data.website.length > 0) return NextResponse.json({ delivered: true }, { status: 200 });

  const key = hashIp(clientIp(req.headers), getSalt());
  if (!allow(`contact:${key}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Demasiados envíos. Intenta en unos minutos." }, { status: 429 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ delivered: false }, { status: 202 });

  try {
    const { website: _website, ...payload } = data;
    void _website;
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...payload, at: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
      redirect: "follow",
    });
    if (!res.ok) return NextResponse.json({ delivered: false }, { status: 202 });
    return NextResponse.json({ delivered: true }, { status: 200 });
  } catch {
    return NextResponse.json({ delivered: false }, { status: 202 });
  }
}
