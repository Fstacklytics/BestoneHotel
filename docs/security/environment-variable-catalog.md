# Environment Variable Catalog — Bestone Hotel

## Purpose

This catalog defines environment variables required for Phase 1 security and infrastructure. Real values must be stored only in environment secret managers such as Vercel Environment Variables, Supabase secrets where applicable, or a future dedicated secret manager.

## Environment Classes

| Environment   | Purpose                                                                |
| ------------- | ---------------------------------------------------------------------- |
| `development` | Local developer environment. No production data or production secrets. |
| `staging`     | Production-equivalent validation environment with isolated data.       |
| `production`  | Live Bestone environment. Restricted access only.                      |

## Public Variables

Variables prefixed with `NEXT_PUBLIC_` may be exposed to browser bundles. They must never contain secrets.

| Variable                            | Purpose                                                                     | Secret? |
| ----------------------------------- | --------------------------------------------------------------------------- | ------- |
| `NEXT_PUBLIC_APP_ENV`               | App environment label.                                                      | No      |
| `NEXT_PUBLIC_WEB_URL`               | Public web app URL.                                                         | No      |
| `NEXT_PUBLIC_ADMIN_URL`             | Admin app URL.                                                              | No      |
| `NEXT_PUBLIC_SUPABASE_URL`          | Supabase project URL.                                                       | No      |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`     | Supabase anonymous key. Must rely on RLS/server authorization, not secrecy. | No      |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`     | Sanity project ID.                                                          | No      |
| `NEXT_PUBLIC_SANITY_DATASET`        | Sanity dataset.                                                             | No      |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name.                                                      | No      |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`    | Cloudflare Turnstile site key.                                              | No      |

## Server-Only Variables

| Variable                         | Purpose                                                      | Rotation Requirement                                  |
| -------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------- |
| `DATABASE_URL`                   | Pooled operational Postgres connection.                      | Rotate on compromise or staff access change.          |
| `DIRECT_DATABASE_URL`            | Direct migration Postgres connection.                        | Highly restricted. Rotate on compromise.              |
| `SUPABASE_SERVICE_ROLE_KEY`      | Supabase privileged key.                                     | Never expose to client. Rotate on compromise.         |
| `SANITY_API_READ_TOKEN`          | Sanity read token for server-side unpublished/preview reads. | Rotate on content team changes.                       |
| `SANITY_REVALIDATE_SECRET`       | HMAC/revalidation webhook secret.                            | Rotate if webhook exposed.                            |
| `CLOUDINARY_API_KEY`             | Cloudinary API key.                                          | Rotate on compromise.                                 |
| `CLOUDINARY_API_SECRET`          | Cloudinary API secret.                                       | Rotate on compromise.                                 |
| `RESEND_API_KEY`                 | Transactional email provider key.                            | Rotate on compromise.                                 |
| `UPSTASH_REDIS_REST_URL`         | Redis endpoint.                                              | Rotate with token.                                    |
| `UPSTASH_REDIS_REST_TOKEN`       | Redis token.                                                 | Rotate on compromise.                                 |
| `TURNSTILE_SECRET_KEY`           | Turnstile verification secret.                               | Rotate on compromise.                                 |
| `SENTRY_AUTH_TOKEN`              | Sentry CI/source map token.                                  | Rotate on compromise.                                 |
| `PII_ENCRYPTION_KEY_BASE64`      | AES-256-GCM PII encryption key.                              | Key-versioned. Rotate through planned migration only. |
| `PII_ENCRYPTION_KEY_VERSION`     | Active PII key version.                                      | Increment during key rotation.                        |
| `PII_HMAC_PEPPER_BASE64`         | Blind-index HMAC pepper.                                     | Rotation requires reindex plan.                       |
| `CSRF_HMAC_SECRET_BASE64`        | CSRF token HMAC key.                                         | Rotate on compromise; invalidates active forms.       |
| `FORM_INTENT_HMAC_SECRET_BASE64` | Form intent HMAC key.                                        | Rotate on compromise; invalidates active forms.       |

## Secret Generation

Use:

```bash
pnpm secrets:generate
```

Do not commit generated output. Copy values into the relevant secret manager.

## Security Rules

1. No production secrets in local `.env`.
2. No server-only variables in client components.
3. No service-role key in browser bundles.
4. No real secret values in documentation, screenshots, tickets, or logs.
5. `NEXT_PUBLIC_` variables are considered public.
6. Encryption key rotation must be planned; never overwrite blindly.
