# Phase 2 Gate Checklist — Security & Infrastructure Foundation

## Status

Phase 2 security foundation created. Pending verification and approval.

## Environment and Secrets

- [x] Environment variable template exists.
- [x] Environment validation schema created.
- [x] Security secret generator created.
- [x] Environment variable catalog documented.
- [x] Public vs server-only variable boundary documented.
- [ ] Real staging secrets provisioned.
- [ ] Real production secrets provisioned.
- [ ] Secret manager ownership confirmed.

## Security Headers

- [x] Public app security headers configured.
- [x] Admin app security headers configured.
- [x] Admin noindex/noarchive header configured.
- [x] Admin no-store header configured.
- [x] CSP baseline configured.
- [ ] CSP verified in browser after dependency install/build.
- [ ] Production nonce-based CSP feasibility reviewed.

## Authentication and Authorization

- [x] Admin RBAC policy helpers created.
- [x] Property access helper created.
- [x] Admin auth/RBAC design documented.
- [ ] Supabase project provisioned.
- [ ] MFA provider configuration verified.
- [ ] Auth middleware implemented in later phase.

## PII and Cryptography

- [x] AES-256-GCM PII encryption helper created.
- [x] HMAC helper created.
- [x] Request fingerprint hashing helper created.
- [x] PII encryption design documented.
- [ ] Key rotation resolver implemented in later phase.
- [ ] PII storage format mapped into Prisma schema in Phase 3.

## CSRF and Form Intent

- [x] CSRF token-pair helper created.
- [x] Signed form intent helper created.
- [x] Form intent verification result contract created.
- [ ] Server cookie integration implemented in inquiry phase.
- [ ] One-time nonce persistence implemented in inquiry phase.

## Anti-Spam Foundation

- [x] Inquiry rate-limit policy contract created.
- [x] Turnstile verification contract created.
- [x] Secure inquiry pipeline documented.
- [ ] Upstash Redis provisioned.
- [ ] Turnstile site/secret keys provisioned.
- [ ] Runtime Turnstile verification implemented in inquiry phase.

## Audit Foundation

- [x] Security audit event taxonomy created.
- [x] Audit requirements documented.
- [ ] Audit database tables implemented in Phase 3.
- [ ] Audit write service implemented in later phase.

## Verification Required

- [ ] Install dependencies.
- [ ] Run `pnpm format:check`.
- [ ] Run `pnpm lint`.
- [ ] Run `pnpm type-check`.
- [ ] Run `pnpm build`.
- [ ] Generate local development secrets with `pnpm secrets:generate`.
- [ ] Confirm no generated secrets are committed.

## Gate Decision

Phase 2 status:

```text
Approved by user instruction: proceed.
```

Once approved, proceed to:

> Phase 3 — Database, Prisma & Source Types
