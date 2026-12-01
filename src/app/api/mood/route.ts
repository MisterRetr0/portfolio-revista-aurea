import { NextResponse } from "next/server";
import { z } from "zod";
import { moodFromHour, moodFromWeather } from "@/lib/mood";
import type { MoodResponse } from "@/types";

export const runtime = "nodejs";

const query = z.object({
  tz: z.string().max(64).optional(),
  hour: z.coerce.number().int().min(0).max(23).optional(),
  lat: z.coerce.number().min(-90).max(90).optional(),
  lon: z.coerce.number().min(-180).max(180).optional(),
});

const round2 = (n: number) => Math.round(n * 100) / 100;

async function fetchWeather(lat: number, lon: number) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(lat));
  url.searchParams.set("longitude", String(lon));
  url.searchParams.set("current", "weather_code,is_day,temperature_2m");
  const res = await fetch(url, { signal: AbortSignal.timeout(2500), next: { revalidate: 900 } });
  if (!res.ok) throw new Error(`open-meteo ${res.status}`);
  const json = (await res.json()) as {
    current?: { weather_code: number; is_day: number; temperature_2m: number };
  };
  if (!json.current) throw new Error("sin datos actuales");
  return {
    code: json.current.weather_code,
    isDay: json.current.is_day === 1,
    tempC: json.current.temperature_2m,
  };
}

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const parsed = query.safeParse(Object.fromEntries(sp));
  if (!parsed.success) {
    return NextResponse.json({ error: "Parámetros inválidos" }, { status: 400 });
  }
  const { hour, lat: qLat, lon: qLon } = parsed.data;

  // (a) coordenadas explícitas (botón "Usar mi ubicación exacta") o cabeceras del proveedor
  const hLat = Number(req.headers.get("x-vercel-ip-latitude"));
  const hLon = Number(req.headers.get("x-vercel-ip-longitude"));
  const hasHeaders = req.headers.get("x-vercel-ip-latitude") !== null && Number.isFinite(hLat) && Number.isFinite(hLon);
  const lat = qLat !== undefined && qLon !== undefined ? round2(qLat) : hasHeaders ? round2(hLat) : undefined;
  const lon = qLat !== undefined && qLon !== undefined ? round2(qLon) : hasHeaders ? round2(hLon) : undefined;
  const cityRaw = req.headers.get("x-vercel-ip-city");
  const city = cityRaw && qLat === undefined ? safeDecode(cityRaw) : undefined;

  if (lat !== undefined && lon !== undefined) {
    try {
      const weather = await fetchWeather(lat, lon);
      const body: MoodResponse = {
        mood: moodFromWeather(weather.code, weather.isDay, hour),
        source: "weather",
        weather,
        ...(city ? { city } : {}),
      };
      return NextResponse.json(body, { headers: { "Cache-Control": "private, max-age=300" } });
    } catch {
      /* cae a la hora local */
    }
  }

  // (b) sin servicios de IP de terceros: hora local enviada por el cliente
  if (hour !== undefined) {
    const body: MoodResponse = { mood: moodFromHour(hour), source: "time" };
    return NextResponse.json(body);
  }
  const body: MoodResponse = { mood: "amber-day", source: "manual-default" };
  return NextResponse.json(body);
}

function safeDecode(v: string): string {
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}
