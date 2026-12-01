/**
 * Geolocalización aproximada que el proveedor añade a la petición.
 * Orden: Cloudflare (Managed Transform "Add visitor location headers") y después Vercel.
 * Los valores se redondean a 2 decimales (≈1 km) y nunca se guardan.
 */
export interface GeoHeaders {
  lat: number;
  lon: number;
  city?: string;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

function decode(v: string): string {
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}

function num(raw: string | null): number | undefined {
  if (raw === null || raw.trim() === "") return undefined;
  const n = Number(raw);
  return Number.isFinite(n) ? n : undefined;
}

function pair(headers: Headers, latKey: string, lonKey: string, cityKey: string): GeoHeaders | undefined {
  const lat = num(headers.get(latKey));
  const lon = num(headers.get(lonKey));
  if (lat === undefined || lon === undefined) return undefined;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) return undefined;
  const cityRaw = headers.get(cityKey);
  const city = cityRaw ? decode(cityRaw) : undefined;
  return { lat: round2(lat), lon: round2(lon), ...(city ? { city } : {}) };
}

export function geoFromHeaders(headers: Headers): GeoHeaders | undefined {
  return (
    pair(headers, "cf-iplatitude", "cf-iplongitude", "cf-ipcity") ??
    pair(headers, "x-vercel-ip-latitude", "x-vercel-ip-longitude", "x-vercel-ip-city")
  );
}
