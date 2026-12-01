import { createHash } from "node:crypto";

/** sha256(ip + salt + fecha) truncado: nunca se guarda la IP en claro. */
export function hashIp(ip: string, salt: string, date = new Date()): string {
  const day = date.toISOString().slice(0, 10);
  return createHash("sha256").update(`${ip}|${salt}|${day}`).digest("hex").slice(0, 16);
}

/**
 * IP del cliente. `cf-connecting-ip` solo es de fiar porque el único camino hasta el
 * contenedor es cloudflared (sin puertos publicados): nadie puede falsearla desde fuera.
 * Si se despliega sin Cloudflare por delante, esa cabecera no debe usarse.
 */
export function clientIp(headers: Headers): string {
  const cf = headers.get("cf-connecting-ip")?.trim();
  if (cf) return cf;
  const fwd = headers.get("x-forwarded-for");
  const first = fwd?.split(",")[0]?.trim();
  return first || headers.get("x-real-ip") || "0.0.0.0";
}

export function getSalt(): string {
  return process.env.TELEMETRY_SALT || "dev-salt-no-usar-en-produccion";
}
