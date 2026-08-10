import type { SlidingWindowRateLimitPolicy } from '@bestone/security';

interface RateLimitBucket {
  attempts: number[];
}

const buckets = new Map<string, RateLimitBucket>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: Date;
}

export function checkInMemorySlidingWindowRateLimit(
  identifier: string,
  policy: SlidingWindowRateLimitPolicy,
  now = Date.now(),
): RateLimitResult {
  const key = `${policy.name}:${identifier}`;
  const bucket = buckets.get(key) ?? { attempts: [] };
  const windowStart = now - policy.windowMs;
  const activeAttempts = bucket.attempts.filter((timestamp) => timestamp > windowStart);

  if (activeAttempts.length >= policy.maxAttempts) {
    const oldestAttempt = Math.min(...activeAttempts);
    return {
      allowed: false,
      remaining: 0,
      resetAt: new Date(oldestAttempt + policy.windowMs),
    };
  }

  activeAttempts.push(now);
  buckets.set(key, { attempts: activeAttempts });

  return {
    allowed: true,
    remaining: policy.maxAttempts - activeAttempts.length,
    resetAt: new Date(now + policy.windowMs),
  };
}
