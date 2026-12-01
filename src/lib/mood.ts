import { MOODS, type Mood } from "@/types";

export const MOOD_STORAGE_KEY = "aurea:mood";

export function isMood(v: unknown): v is Mood {
  return typeof v === "string" && (MOODS as readonly string[]).includes(v);
}

/** Códigos WMO que se leen como "nublado/lluvia/niebla". */
export function isGloomyWeather(code: number): boolean {
  return (
    code === 3 ||
    code === 45 ||
    code === 48 ||
    (code >= 51 && code <= 67) ||
    (code >= 80 && code <= 82) ||
    (code >= 95 && code <= 99)
  );
}

/** Noche: de 19:00 a 05:59. */
export function isNightHour(hour: number): boolean {
  return hour >= 19 || hour <= 5;
}

export function moodFromHour(hour: number): Mood {
  return isNightHour(hour) ? "jazz-night" : "amber-day";
}

export function moodFromWeather(code: number, isDay: boolean, hour?: number): Mood {
  if (!isDay || (hour !== undefined && isNightHour(hour))) return "jazz-night";
  if (isGloomyWeather(code)) return "liminal-green";
  return "amber-day";
}

export function localHour(): number {
  try {
    const h = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23" }).format(new Date());
    const n = parseInt(h, 10);
    return Number.isFinite(n) ? n : new Date().getHours();
  } catch {
    return new Date().getHours();
  }
}

export function localTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "";
  }
}
