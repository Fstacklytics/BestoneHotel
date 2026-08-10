# ADR 0003 — Security Model

## Status

Proposed for Phase 0 approval.

## Context

The Bestone platform collects sensitive guest inquiry information, including names, contact details, travel dates, special occasions, and free-form guest requests. It also provides an internal admin dashboard for reservations teams. The platform must be secure by default, property-scoped, auditable, and aligned with luxury UX expectations.

## Decision

Bestone Phase 1 will implement a layered security model based on least privilege, fail-safe defaults, complete mediation, separation of privilege, defense in depth, and zero trust.

## Trust Boundaries

| Boundary            | Trust Level                     | Controls                                                        |
| ------------------- | ------------------------------- | --------------------------------------------------------------- |
| Public browser      | Untrusted                       | Validation, CSRF, form intent, Turnstile, honeypot, rate limit. |
| Public API routes   | Semi-trusted server boundary    | Input validation, rate limits, no privileged admin actions.     |
| Admin browser       | Untrusted until authenticated   | MFA, secure cookies, server-side RBAC.                          |
| Admin server routes | Trusted only after mediation    | Role checks, property checks, audit logs.                       |
| CMS                 | Trusted for public content only | No guest PII, HMAC webhooks.                                    |
| Database            | Sensitive operational store     | Encryption, least-privilege access, auditing.                   |
| Email provider      | External processor              | Minimal required PII, delivery logs.                            |
| Cloudinary          | Public media delivery           | No PII assets.                                                  |

## Authentication

Admin authentication will use Supabase Auth with MFA. Application authorization will be enforced by the Bestone database, not by client-side claims alone.

A valid admin request requires:

1. Authenticated Supabase session.
2. MFA satisfied.
3. Active `admin_user_profile`.
4. Valid role.
5. Property access where relevant.
6. Action permission.

## Authorization

Authorization is server-side and deny-by-default.

Roles:

- `super_admin`
- `property_manager`
- `reservations_agent`
- `content_editor`

Property-scoped roles may only access inquiries for assigned properties.

## PII Protection

PII will be encrypted at application level using AES-256-GCM.

Encrypted or protected fields include:

- Guest first name.
- Guest last name.
- Guest email.
- Guest phone.
- Special requests.
- Potentially sensitive internal notes.

Search and duplicate detection use HMAC blind indexes rather than plaintext.

Required blind indexes:

- `guestEmailHmac`
- `guestLastNameHmac`
- `ipAddressHash`
- `sessionHash`

Raw IP addresses must not be stored.

## Inquiry API Security

`POST /api/inquiries` must enforce:

1. Method and content-type checks.
2. Body size limits.
3. Origin/host validation.
4. CSRF token validation.
5. Signed form intent validation.
6. Honeypot validation.
7. Time-on-page scoring.
8. Cloudflare Turnstile verification.
9. Sliding-window rate limiting.
10. Zod schema validation.
11. Property/room relationship validation.
12. Duplicate detection via email HMAC.
13. PII encryption before persistence.
14. Audit logging.

## Admin Security

Admin routes must be:

- Authenticated.
- MFA-protected.
- Property-scoped.
- No-store.
- Noindex.
- Audited for sensitive actions.

PII detail views and exports must be logged.

## Audit Events

Required audit events:

- Admin login success/failure.
- MFA challenge success/failure.
- Inquiry created.
- Inquiry viewed.
- PII decrypted/viewed.
- Inquiry status changed.
- Internal note added.
- Assignment changed.
- CSV export generated.
- Email notification sent/failed.
- Sanity webhook received/rejected.
- Rate-limit event.
- Spam classification.

## Security Headers

Production must include:

- Content-Security-Policy.
- Strict-Transport-Security.
- X-Content-Type-Options.
- Referrer-Policy.
- Permissions-Policy.
- Frame ancestor restrictions.

## Logging Rules

Never log:

- Plaintext email.
- Plaintext phone.
- Full special requests.
- Encryption keys.
- HMAC peppers.
- Session tokens.
- Raw Turnstile tokens.

## Consequences

### Positive

- Strong guest PII protection.
- Clear access boundaries.
- Strong auditability.
- Low-friction guest UX.
- Lower operational risk.

### Tradeoffs

- Requires rigorous service-layer discipline.
- PII search is limited to approved blind-index patterns.
- Operational debugging must avoid plaintext data exposure.

## Phase 0 Security Approval Criteria

- Security model approved by project leadership.
- PII fields confirmed.
- Admin roles confirmed.
- Audit event list confirmed.
- Inquiry anti-spam model approved.
