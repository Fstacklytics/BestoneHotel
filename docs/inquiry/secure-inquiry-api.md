# Secure Inquiry API — Bestone Hotel Phase 8

## Implemented Routes

```text
GET  /api/inquiries/form-intent
POST /api/inquiries
```

## Purpose

The inquiry API receives manual reservation inquiries only. It does not create bookings, process payments, check availability, query rates, or call any IBE/PMS/GDS system.

## Form Intent Route

`GET /api/inquiries/form-intent` creates:

- CSRF cookie.
- CSRF form token.
- Signed form intent.
- Dynamic honeypot field name.
- Expiration timestamp.

The CSRF cookie is:

- HttpOnly.
- SameSite strict.
- Secure in production.
- Short-lived.

## Submission Route Pipeline

`POST /api/inquiries` implements:

1. JSON content-type enforcement.
2. Origin validation.
3. IP sliding-window rate limiting.
4. Signed form intent verification.
5. Dynamic honeypot verification.
6. Server-side time-on-page threshold.
7. CSRF token verification.
8. Zod schema validation.
9. Session rate limiting.
10. Optional Turnstile verification, required in production.
11. Email HMAC duplicate/rate checks.
12. Operational property inquiry eligibility check.
13. Duplicate inquiry detection.
14. PII encryption with AES-256-GCM.
15. Inquiry persistence with nested status history, audit log, and queued email records.
16. Safe public reference response.

## Anti-Spam Behavior

Obvious bot submissions may receive a fake success response. This prevents bot operators from learning which control rejected them.

Signals include:

- Honeypot field populated.
- Submission too quickly after form intent issue.
- Missing/failed Turnstile in production.
- Rate-limit triggers.

## PII Handling

Encrypted before persistence:

- Guest first name.
- Guest last name.
- Guest email.
- Guest phone.
- Preferred contact time.
- Special requests.

Blind indexes:

- Guest email HMAC.
- Guest last name HMAC.
- IP hash.
- User-agent hash.
- Session hash.

## Duplicate Detection

Duplicate detection key:

```text
guestEmailHmac + propertyId + checkInDate within 24 hours
```

Duplicates return the existing reference number and do not create another inquiry.

## Rate Limiting

Implemented policies:

- IP hash: 5 attempts/hour.
- Session hash: 5 attempts/hour.
- Email HMAC: 3 attempts/day.

Current implementation uses an in-memory sliding-window boundary for development. Production should replace this with Upstash Redis while preserving the same policy contract.

## Email Behavior

The route queues email notification records in PostgreSQL:

- Guest confirmation.
- Staff notification.

Actual Resend dispatch remains a later integration step.

## No-IBE Boundary

The route contains no IBE credentials, no availability logic, no rate lookup, no payment handling, and no booking confirmation logic.
