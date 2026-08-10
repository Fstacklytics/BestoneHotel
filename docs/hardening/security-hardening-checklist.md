# Phase 12 Security Hardening Checklist — Bestone Hotel

## Purpose

This checklist defines the security hardening requirements before staging and production deployment.

## Completed in Current Codebase

- [x] Prisma schema validates.
- [x] Prisma client generates.
- [x] Web app type-check passes.
- [x] Admin app type-check passes.
- [x] Web production build passes.
- [x] Admin production build passes.
- [x] Static no-placeholder/no-forbidden-booking-CTA audit passes.
- [x] Security headers configured for web and admin.
- [x] Admin routes configured as noindex/no-store.
- [x] Inquiry form intent route implemented.
- [x] CSRF validation implemented.
- [x] Dynamic honeypot implemented.
- [x] Time-on-page threshold implemented.
- [x] PII encryption implemented in inquiry path.
- [x] HMAC duplicate detection implemented.
- [x] Audit log creation implemented for inquiry creation and duplicate return.

## Required Before Staging Sign-Off

- [ ] Run database migration against staging Supabase/Postgres.
- [ ] Configure real environment secrets.
- [ ] Replace in-memory rate limiter with Upstash Redis for production-like staging.
- [ ] Configure Cloudflare Turnstile site and secret keys.
- [ ] Confirm Turnstile client rendering works.
- [ ] Configure Resend domain and verify DNS records.
- [ ] Implement actual email dispatch worker or server action.
- [ ] Configure Sentry DSN.
- [ ] Configure Cloudflare WAF and DNS.
- [ ] Confirm CSP does not block Sanity, Turnstile, or Cloudinary.

## Required Before Production Sign-Off

- [ ] Run dependency audit.
- [ ] Verify no production secrets in repository.
- [ ] Verify Vercel environment variable scoping.
- [ ] Verify HSTS and HTTPS.
- [ ] Verify admin auth is protected by Supabase Auth + MFA.
- [ ] Verify admin RBAC middleware.
- [ ] Verify PII view audit logging.
- [ ] Verify PII export restriction.
- [ ] Verify `/dev/design-system` is removed or protected.
- [ ] Verify error pages are brand-safe.
- [ ] Verify no IBE/payment/availability code exists.
