interface Bucket {
  hits: number[];
  windowMs: number;
}

const buckets = new Map<string, Bucket>();
const SWEEP_EVERY_MS = 60_000;
let lastSweep = 0;

/** Drop keys whose hits have all expired so the map cannot grow without bound. */
function sweep(now: number) {
  if (now - lastSweep < SWEEP_EVERY_MS) return;
  lastSweep = now;
  for (const [key, bucket] of buckets) {
    if (bucket.hits.every((at) => now - at >= bucket.windowMs)) buckets.delete(key);
  }
}

export function withinRateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  sweep(now);
  const recent = (buckets.get(key)?.hits ?? []).filter((at) => now - at < windowMs);
  if (recent.length >= limit) {
    buckets.set(key, { hits: recent, windowMs });
    return false;
  }
  recent.push(now);
  buckets.set(key, { hits: recent, windowMs });
  return true;
}
