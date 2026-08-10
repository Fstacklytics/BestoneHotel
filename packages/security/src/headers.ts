export interface SecurityHeader {
  key: string;
  value: string;
}

export const baselineSecurityHeaders: SecurityHeader[] = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'X-Frame-Options', value: 'DENY' },
];

export const adminSecurityHeaders: SecurityHeader[] = [
  ...baselineSecurityHeaders,
  { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
  { key: 'Cache-Control', value: 'no-store, max-age=0' },
];

export function createContentSecurityPolicy({ isDevelopment }: { isDevelopment: boolean }): string {
  const scriptSrc = isDevelopment
    ? "'self' 'unsafe-inline' 'unsafe-eval'"
    : "'self' 'unsafe-inline'";

  return [
    "default-src 'self'",
    `script-src ${scriptSrc} https://challenges.cloudflare.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://res.cloudinary.com https://cdn.sanity.io",
    "font-src 'self' data:",
    "media-src 'self' https://res.cloudinary.com",
    "connect-src 'self' https://*.supabase.co https://*.sanity.io https://api.resend.com https://challenges.cloudflare.com",
    'frame-src https://challenges.cloudflare.com',
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}
