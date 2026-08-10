# API Security Test Plan — Bestone Hotel

## Scope

Routes:

- `GET /api/inquiries/form-intent`
- `POST /api/inquiries`
- `POST /api/revalidate`

## Inquiry Form Intent Tests

- [ ] Returns CSRF token.
- [ ] Sets HttpOnly CSRF cookie.
- [ ] Returns signed form intent.
- [ ] Returns dynamic honeypot name.
- [ ] Expiration timestamp is within expected TTL.
- [ ] Works for brand-level inquiry.
- [ ] Works for property-level inquiry.
- [ ] Works for room-prefilled inquiry.

## Inquiry Submission Tests

- [ ] Rejects non-JSON content-type.
- [ ] Rejects oversized body.
- [ ] Rejects invalid origin.
- [ ] Rejects missing/invalid CSRF.
- [ ] Rejects missing/invalid form intent.
- [ ] Fake-successes honeypot submission.
- [ ] Fake-successes too-fast submission.
- [ ] Rate-limits by IP hash.
- [ ] Rate-limits by session hash.
- [ ] Rate-limits by email HMAC.
- [ ] Validates Zod schema.
- [ ] Validates property inquiry eligibility.
- [ ] Creates encrypted PII record.
- [ ] Creates audit log.
- [ ] Creates status history.
- [ ] Creates email notification queue records.
- [ ] Duplicate inquiry returns original reference number.

## Revalidation Webhook Tests

- [ ] Rejects missing signature.
- [ ] Rejects invalid signature.
- [ ] Accepts valid HMAC signature.
- [ ] Revalidates brand settings routes.
- [ ] Revalidates property routes.
- [ ] Revalidates room routes.
- [ ] Revalidates story routes.

## No-IBE Regression Tests

- [ ] No endpoint checks availability.
- [ ] No endpoint returns live rate data.
- [ ] No endpoint creates booking confirmation.
- [ ] No endpoint handles payment/card data.
- [ ] No IBE/PMS/GDS secrets are required.
