import { z } from 'zod';

const optionalUrl = z.string().url().optional().or(z.literal(''));
const optionalNonEmpty = z.string().min(1).optional().or(z.literal(''));

export const serverEnvironmentSchema = z.object({
  NEXT_PUBLIC_APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  NEXT_PUBLIC_WEB_URL: z.string().url(),
  NEXT_PUBLIC_ADMIN_URL: z.string().url(),

  DATABASE_URL: optionalNonEmpty,
  DIRECT_DATABASE_URL: optionalNonEmpty,

  NEXT_PUBLIC_SUPABASE_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optionalNonEmpty,
  SUPABASE_SERVICE_ROLE_KEY: optionalNonEmpty,

  NEXT_PUBLIC_SANITY_PROJECT_ID: optionalNonEmpty,
  NEXT_PUBLIC_SANITY_DATASET: optionalNonEmpty,
  SANITY_API_READ_TOKEN: optionalNonEmpty,
  SANITY_REVALIDATE_SECRET: optionalNonEmpty,

  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: optionalNonEmpty,
  CLOUDINARY_API_KEY: optionalNonEmpty,
  CLOUDINARY_API_SECRET: optionalNonEmpty,

  RESEND_API_KEY: optionalNonEmpty,
  RESEND_FROM_EMAIL: z.string().email().optional().or(z.literal('')),

  GITHUB_OAUTH_CLIENT_ID: optionalNonEmpty,
  GITHUB_OAUTH_CLIENT_SECRET: optionalNonEmpty,

  UPSTASH_REDIS_REST_URL: optionalUrl,
  UPSTASH_REDIS_REST_TOKEN: optionalNonEmpty,

  NEXT_PUBLIC_TURNSTILE_SITE_KEY: optionalNonEmpty,
  TURNSTILE_SECRET_KEY: optionalNonEmpty,

  SENTRY_DSN: optionalUrl,
  SENTRY_AUTH_TOKEN: optionalNonEmpty,

  PII_ENCRYPTION_KEY_BASE64: optionalNonEmpty,
  PII_ENCRYPTION_KEY_VERSION: z.coerce.number().int().positive().default(1),
  PII_HMAC_PEPPER_BASE64: optionalNonEmpty,
  CSRF_HMAC_SECRET_BASE64: optionalNonEmpty,
  FORM_INTENT_HMAC_SECRET_BASE64: optionalNonEmpty,
});

export type ServerEnvironment = z.infer<typeof serverEnvironmentSchema>;

export function parseServerEnvironment(environment: NodeJS.ProcessEnv): ServerEnvironment {
  return serverEnvironmentSchema.parse(environment);
}
