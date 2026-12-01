import { NextResponse } from "next/server";
import { getTelemetryStore } from "@/lib/telemetry-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const token = process.env.SUMMARY_TOKEN;
  if (!token) {
    if (process.env.NODE_ENV === "production") return new Response(null, { status: 404 });
  } else if (req.headers.get("authorization") !== `Bearer ${token}`) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const summary = await getTelemetryStore().summary();
  return NextResponse.json(summary, { headers: { "Cache-Control": "no-store" } });
}
