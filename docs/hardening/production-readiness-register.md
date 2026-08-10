# Production Readiness Register — Bestone Hotel

## Current Status

```text
Not production-ready yet. Build-ready and review-ready.
```

## Open Items

| ID     | Severity | Area           | Item                                                               | Required Before |
| ------ | -------- | -------------- | ------------------------------------------------------------------ | --------------- |
| PR-001 | High     | Infrastructure | Provision real Supabase/Postgres staging and production databases. | Staging         |
| PR-002 | High     | Security       | Replace in-memory rate limiting with Upstash Redis.                | Production      |
| PR-003 | High     | Admin          | Implement Supabase Auth + MFA route protection.                    | Production      |
| PR-004 | High     | Security       | Implement PII view/decrypt service with audit logging.             | Production      |
| PR-005 | Medium   | Email          | Implement Resend dispatch for queued email records.                | Staging         |
| PR-006 | Medium   | CMS            | Connect real Sanity project and dataset.                           | Staging         |
| PR-007 | Medium   | Media          | Replace placeholder gradients with Cloudinary/Sanity images.       | Brand Review    |
| PR-008 | Medium   | Typography     | Add approved production fonts with `next/font/local`.              | Brand Review    |
| PR-009 | Medium   | QA             | Run browser accessibility testing.                                 | Staging         |
| PR-010 | Medium   | Ops            | Configure Sentry.                                                  | Staging         |
| PR-011 | Medium   | Security       | Configure Cloudflare Turnstile keys and client rendering.          | Staging         |
| PR-012 | Low      | UX             | Protect/remove `/dev/design-system`.                               | Production      |

## No-IBE Status

No IBE/PMS/GDS/payment/live availability/live rate integration exists. This must be rechecked before production.
