# Rollback Readiness — Bestone Hotel

## Purpose

Rollback must be clear before production launch.

## Vercel Rollback

Vercel deployments are immutable. Rollback path:

```bash
vercel rollback [previous-production-deployment-url]
```

## Database Rollback Principle

Use additive migrations before launch:

- Add tables.
- Add nullable columns.
- Add indexes.
- Avoid destructive changes.

Do not drop or rename production columns in the same deployment that uses them.

## Content Rollback

Sanity content rollback options:

- Revert document publish.
- Restore previous document revision.
- Trigger revalidation webhook.

## Cloudflare Rollback

- Keep DNS TTL low during launch.
- Confirm previous deployment or holding page is available.
- Avoid irreversible cache rules without validation.

## Inquiry Safety

If inquiry API fails in production:

1. Roll back deployment.
2. Confirm inquiry form route loads.
3. Confirm fallback contact details are visible.
4. Review Sentry/API logs.
5. Verify no partial plaintext PII was logged.

## No-IBE Rollback

No booking integration exists, so rollback does not need to coordinate external reservation systems in Phase 1.
