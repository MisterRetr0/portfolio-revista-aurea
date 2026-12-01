interface Bucket {
  hits: number[];
}

const buckets = new Map<string, Bucket>();

/** Rate-limit en memoria (ventana deslizante). Devuelve true si se permite. */
export function allow(key: string, max: number, windowMs: number, now = Date.now()): boolean {
  const b = buckets.get(key) ?? { hits: [] };
  b.hits = b.hits.filter((t) => now - t < windowMs);
  if (b.hits.length >= max) {
    buckets.set(key, b);
    return false;
  }
  b.hits.push(now);
  buckets.set(key, b);
  if (buckets.size > 2000) {
    for (const [k, v] of buckets) if (v.hits.every((t) => now - t >= windowMs)) buckets.delete(k);
  }
  return true;
}
