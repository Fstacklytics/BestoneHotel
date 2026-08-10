# Environment & Secrets Verification — Bestone Hotel

## Required Secret Groups

## Web App

- `NEXT_PUBLIC_APP_ENV`
- `NEXT_PUBLIC_WEB_URL`
- `NEXT_PUBLIC_ADMIN_URL`
- `DATABASE_URL`
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_READ_TOKEN`
- `SANITY_REVALIDATE_SECRET`
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`
- `SENTRY_DSN`
- `PII_ENCRYPTION_KEY_BASE64`
- `PII_ENCRYPTION_KEY_VERSION`
- `PII_HMAC_PEPPER_BASE64`
- `CSRF_HMAC_SECRET_BASE64`
- `FORM_INTENT_HMAC_SECRET_BASE64`

## Admin App

- `NEXT_PUBLIC_APP_ENV`
- `NEXT_PUBLIC_WEB_URL`
- `NEXT_PUBLIC_ADMIN_URL`
- `DATABASE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SENTRY_DSN`

## Verification Rules

- [ ] No real secrets committed.
- [ ] Preview env does not use production database.
- [ ] Staging and production secrets are separate.
- [ ] PII encryption key is 32 bytes base64.
- [ ] HMAC peppers are strong random values.
- [ ] Turnstile keys match environment domain.
- [ ] Resend domain is verified.
- [ ] Sanity webhook secret matches configured webhook.
- [ ] Vercel variables are scoped correctly by environment.
