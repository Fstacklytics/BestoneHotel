export interface SlidingWindowRateLimitPolicy {
  name: string;
  windowMs: number;
  maxAttempts: number;
}

export const inquiryRateLimitPolicies = {
  byIp: {
    name: 'inquiry:ip',
    windowMs: 60 * 60 * 1000,
    maxAttempts: 5,
  },
  byEmailHmac: {
    name: 'inquiry:email-hmac',
    windowMs: 24 * 60 * 60 * 1000,
    maxAttempts: 3,
  },
  bySession: {
    name: 'inquiry:session',
    windowMs: 60 * 60 * 1000,
    maxAttempts: 5,
  },
} satisfies Record<string, SlidingWindowRateLimitPolicy>;
