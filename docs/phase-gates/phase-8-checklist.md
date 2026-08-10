# Phase 8 Gate Checklist — Inquiry Form & Secure API

## Status

Phase 8 secure inquiry API created. Pending verification and approval.

## Secure Form Intent

- [x] Form intent route created.
- [x] CSRF cookie created.
- [x] CSRF form token created.
- [x] Signed form intent created.
- [x] Dynamic honeypot field name created.
- [x] Form intent expiration returned.

## Inquiry Form UX

- [x] Client inquiry form created.
- [x] Three-step flow implemented.
- [x] Property preselection supported.
- [x] Room slug prefill supported.
- [x] Consent checkbox included.
- [x] Confirmation reference display implemented.
- [x] Human-readable error display implemented.

## API Security Pipeline

- [x] JSON content-type enforcement.
- [x] Origin validation.
- [x] IP rate limiting.
- [x] Signed form intent verification.
- [x] Dynamic honeypot verification.
- [x] Time-on-page threshold.
- [x] CSRF verification.
- [x] Zod validation.
- [x] Session rate limiting.
- [x] Turnstile verification contract used.
- [x] Email HMAC rate limiting.
- [x] Duplicate detection.
- [x] PII encryption.
- [x] Audit logging.
- [x] Email notification queue records.

## Database Persistence

- [x] Inquiry create path implemented.
- [x] Status history nested create implemented.
- [x] Audit log nested create implemented.
- [x] Guest and staff email notification records created.
- [x] Spam signal logging path implemented.

## No-IBE Controls

- [x] No availability call introduced.
- [x] No live pricing call introduced.
- [x] No booking creation introduced.
- [x] No payment handling introduced.
- [x] No IBE/PMS/GDS credentials introduced.
- [x] Confirmation copy states inquiry is not booking confirmation.

## Verification Required

- [ ] Install dependencies.
- [ ] Run `pnpm --filter @bestone/web type-check`.
- [ ] Run `pnpm --filter @bestone/web build`.
- [ ] Run Prisma generate.
- [ ] Run database migration.
- [ ] Configure local/staging security secrets.
- [ ] Submit valid inquiry in staging.
- [ ] Verify encrypted PII in database.
- [ ] Verify duplicate inquiry behavior.
- [ ] Verify rate-limit behavior.
- [ ] Verify honeypot fake success behavior.
- [ ] Verify production Turnstile behavior.

## Gate Decision

Phase 8 status:

```text
Approved by user instruction: proceed.
```

Once approved, proceed to:

> Phase 9 — Admin Dashboard
