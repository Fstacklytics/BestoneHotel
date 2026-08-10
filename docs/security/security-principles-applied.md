# Software Security Design Principles Applied to Bestone Hotel

## Purpose

This document maps foundational and modern software security principles directly to the Bestone Hotel Phase 1 implementation.

## Least Privilege

Bestone application:

- Admin users receive only the role and property access they require.
- Property managers and reservations agents are scoped to assigned properties.
- Content editors manage CMS content only, not inquiry PII.
- Public Sanity tokens are read-only.
- Service-role keys are server-only.
- CSV export with PII is restricted to Super Admin.

## Fail-Safe Defaults

Bestone application:

- Unknown permissions deny access.
- Unauthenticated admin access redirects or returns 401.
- Authenticated but unauthorized access returns 403.
- Unknown property slugs return 404.
- Unpublished CMS content is hidden from public routes.
- Failed form-intent validation blocks inquiry persistence.
- IBE fields are inactive by default.

## Economy of Mechanism

Bestone application:

- Use a small, coherent stack.
- Avoid microservices in Phase 1.
- Avoid booking-engine complexity in Phase 1.
- Centralize security utilities in `packages/security`.
- Centralize data access in services/repositories.

## Complete Mediation

Bestone application:

- Every admin request checks auth, MFA, role, and property access.
- Every mutation revalidates permissions server-side.
- Every inquiry submission validates intent, CSRF, Turnstile, rate limit, schema, and property legitimacy.
- Every CMS webhook validates HMAC.

## Open Design

Bestone application:

- Security architecture is documented.
- Protection does not rely on hidden implementation details.
- Secrets are protected, but the design is reviewable.
- Cryptography uses standard primitives.

## Separation of Privilege

Bestone application:

- Admin access requires authentication + MFA + active profile + role authorization.
- PII export requires Super Admin role and explicit export action.
- CMS publishing rights do not grant inquiry access.
- Inquiry status changes require both property access and allowed workflow transition.

## Least Common Mechanism

Bestone application:

- Public app, admin app, and CMS studio are separated.
- Guest PII is never stored in Sanity.
- Cloudinary stores public media only.
- Public APIs and admin APIs are separated.
- Shared packages are carefully bounded.

## Psychological Acceptability

Bestone application:

- No intrusive visible CAPTCHA by default.
- Security feedback is calm and human-readable.
- MFA uses standard TOTP flows.
- Form validation is inline and actionable.
- Admin workflows prioritize clarity over security theater.

## Defense in Depth

Bestone application layers:

1. Cloudflare WAF.
2. Turnstile.
3. CSRF.
4. Signed form intent.
5. Honeypot.
6. Time-on-page scoring.
7. Rate limiting.
8. Zod validation.
9. PII encryption.
10. HMAC blind indexes.
11. RBAC.
12. Audit logs.
13. Sentry monitoring.

## Attack Surface Reduction

Bestone application:

- No IBE integration in Phase 1.
- No payment data.
- No guest accounts.
- No live availability endpoints.
- No live social feed scripts.
- No unnecessary public mutation endpoints.
- No direct database access from client components.

## Secure by Default

Bestone application:

- TypeScript strict mode.
- Deny-by-default RBAC.
- Admin routes `no-store` and `noindex`.
- Secure cookies.
- MFA required.
- CSP and security headers from initial deployment.
- PII encrypted by default.

## Separation of Concerns

Bestone application:

- CMS content is separate from inquiry operations.
- UI components are separate from data services.
- Security utilities are separate from UI.
- Email provider is behind `packages/email`.
- Future IBE will be behind a dedicated adapter boundary.

## Input Validation / Distrust of Input

Bestone application:

- Zod validation for all API inputs.
- Sanitize free-text fields.
- Validate date logic.
- Validate property-room relationships.
- Validate country codes.
- Limit UTM field lengths.
- Reject malformed JSON and oversized payloads.

## Secure Weakest Link

Bestone application:

- CMS webhooks protected with HMAC.
- Email provider domain authenticated.
- Cloudinary contains no PII.
- Admin MFA required.
- Environment variables validated.
- Dependency audits run in CI.

## Avoid Security by Obscurity

Bestone application:

- Hidden honeypots supplement but do not replace validation/rate limits.
- Endpoint secrecy is not relied upon.
- Auth and authorization remain explicit.

## Accountability / Non-Repudiation

Bestone application:

- Admin actions are logged.
- PII views are logged.
- Exports are logged.
- Status transitions are immutable.
- Email notifications are logged.
- Webhook events are logged.

## Confidentiality, Integrity, Availability

### Confidentiality

- PII encryption.
- RBAC.
- MFA.
- No PII in CMS.
- Restricted exports.

### Integrity

- Prisma constraints.
- Zod validation.
- Immutable status history.
- HMAC webhook validation.
- Audit logs.

### Availability

- Vercel CDN.
- ISR.
- Cloudinary CDN.
- Cloudflare WAF.
- Rate limiting.
- Graceful static fallbacks.

## Zero Trust

Bestone application:

- Internal requests are not trusted automatically.
- Every admin operation re-checks identity and authorization.
- Webhooks are authenticated.
- Client-provided IDs are validated against server-side data.

## Cryptography as a Primitive

Bestone application:

- AES-256-GCM for PII encryption.
- HMAC-SHA256 for blind indexes and webhook validation.
- Secure random nonces for form intents.
- No custom crypto algorithms.

## Secure Defaults over Secure Options

Bestone application:

- New admins require MFA.
- New roles have no access until explicitly granted.
- New properties are not inquiry-active until operational config exists.
- New IBE fields do not activate booking behavior.
