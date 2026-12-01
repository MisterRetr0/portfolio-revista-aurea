import { NextResponse } from "next/server";
import { projects } from "@/content/projects";

export const runtime = "nodejs";

export function GET() {
  return NextResponse.json(
    { projects },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
  );
}
