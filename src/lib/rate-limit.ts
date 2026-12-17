/**
 * Fixed-window, in-memory rate limiter.
 *
 * Suitable for a single server instance. On serverless platforms each instance
 * keeps its own counts, so the limit is per instance; use a shared store such
 * as Redis if stricter guarantees are needed.
 */
export type RateLimitResult = { allowed: boolean; retryAfterSeconds: number };

export function createRateLimiter(options: {
  limit: number;
  windowMs: number;
  maxKeys?: number;
}) {
  const { limit, windowMs, maxKeys = 5000 } = options;
  const hits = new Map<string, { count: number; resetAt: number }>();

  return function check(
    key: string,
    now: number = Date.now(),
  ): RateLimitResult {
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      if (hits.size >= maxKeys) {
        for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
        if (hits.size >= maxKeys) {
          const oldest = hits.keys().next().value;
          if (oldest !== undefined) hits.delete(oldest);
        }
      }
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, retryAfterSeconds: 0 };
    }
    if (entry.count >= limit) {
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
      };
    }
    entry.count += 1;
    return { allowed: true, retryAfterSeconds: 0 };
  };
}
