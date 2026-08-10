# Secure Inquiry Pipeline — Bestone Hotel

## Purpose

This document defines the security pipeline for `POST /api/inquiries`. Implementation will occur in the dedicated inquiry phase, but the primitives and contracts are established during Phase 2.

## Route

```text
POST /api/inquiries
```

## Strategic Boundary

This route creates a manual inquiry. It must not:

- Query availability.
- Query live rates.
- Create a booking.
- Process payments.
- Call an IBE, PMS, GDS, or booking API.

## Required Pipeline

1. Enforce `POST`.
2. Enforce JSON content-type.
3. Enforce body size limit.
4. Validate origin/host.
5. Verify CSRF token.
6. Verify signed form intent.
7. Validate honeypot fields.
8. Evaluate server-side time-on-page.
9. Verify Cloudflare Turnstile token.
10. Apply sliding-window rate limits.
11. Validate payload using Zod.
12. Validate property is active and inquiry-enabled.
13. Validate room belongs to selected property, if provided.
14. Create duplicate-detection email HMAC.
15. Check duplicate inquiry window.
16. Encrypt PII using AES-256-GCM.
17. Persist inquiry in a transaction.
18. Evaluate routing rules.
19. Create audit logs.
20. Queue/log emails.
21. Return safe reference response.

## Phase 2 Primitives Created

Package:

```text
packages/security
```

Server-only entry point:

```text
@bestone/security/server
```

Created primitives:

- AES-256-GCM PII encryption contract.
- HMAC blind-index helpers.
- CSRF double-submit token helpers.
- Signed form intent helpers.
- IP/user-agent hashing helpers.
- Rate-limit policy definitions.
- Turnstile verification type contracts.

## Bot Handling Rules

| Signal                              | Handling                                                  |
| ----------------------------------- | --------------------------------------------------------- |
| Honeypot populated                  | Classify as spam or fake success.                         |
| Submit under minimum time threshold | High risk; suppress if combined with other signals.       |
| Turnstile failure                   | Reject or suppress depending aggregate risk.              |
| Rate limit exceeded                 | Refined 429 for likely human; fake success for clear bot. |
| Duplicate detected                  | Return original reference number where appropriate.       |

## PII Rules

- Encrypt before persistence.
- Use HMAC for duplicate detection.
- Never log plaintext PII.
- Never store raw IP.
- Never expose internal inquiry UUID to public confirmation UI.

## Audit Rules

Log:

- Inquiry created.
- Spam classified.
- Rate limit triggered.
- Duplicate detected.
- Email queued/sent/failed.

## Future Implementation Note

When implemented, the route must be integrated through service/repository layers. Components and form UI must not know how encryption, routing, or persistence are performed.
