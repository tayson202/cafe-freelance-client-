interface RateLimitRecord {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
  retryAfterSeconds: number;
}

const rateLimitStore = new Map<string, RateLimitRecord>();

// Periodic cleanup to prevent unbounded memory growth
if (typeof setInterval !== "undefined") {
  const timer = setInterval(() => {
    const now = Date.now();
    for (const [key, record] of rateLimitStore.entries()) {
      if (now > record.resetAt) {
        rateLimitStore.delete(key);
      }
    }
  }, 5 * 60 * 1000);

  if (typeof timer === "object" && "unref" in timer && typeof timer.unref === "function") {
    timer.unref();
  }
}

export function checkRateLimit(
  identifier: string,
  options: { limit: number; windowSeconds: number } = { limit: 10, windowSeconds: 60 }
): RateLimitResult {
  const now = Date.now();
  const windowMs = options.windowSeconds * 1000;
  const existing = rateLimitStore.get(identifier);

  if (!existing || now > existing.resetAt) {
    const resetAt = now + windowMs;
    rateLimitStore.set(identifier, { count: 1, resetAt });
    return {
      success: true,
      limit: options.limit,
      remaining: Math.max(0, options.limit - 1),
      reset: Math.ceil(resetAt / 1000),
      retryAfterSeconds: options.windowSeconds,
    };
  }

  if (existing.count >= options.limit) {
    const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return {
      success: false,
      limit: options.limit,
      remaining: 0,
      reset: Math.ceil(existing.resetAt / 1000),
      retryAfterSeconds,
    };
  }

  existing.count += 1;
  return {
    success: true,
    limit: options.limit,
    remaining: Math.max(0, options.limit - existing.count),
    reset: Math.ceil(existing.resetAt / 1000),
    retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

export function resetRateLimitStore(): void {
  rateLimitStore.clear();
}
