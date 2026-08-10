# Phase 3 Gate Checklist — Database, Prisma & Source Types

## Status

Phase 3 database schema created. Pending verification and approval.

## Prisma Schema

- [x] Prisma schema file created.
- [x] PostgreSQL datasource configured.
- [x] Prisma client generator configured.
- [x] Inquiry status enum implemented.
- [x] Admin role enum implemented.
- [x] Audit actor enum implemented.
- [x] Email status enum implemented.
- [x] Routing rule status enum implemented.

## Operational Tables

- [x] `Property` model implemented.
- [x] `PropertyOperationalConfig` model implemented.
- [x] `AdminUserProfile` model implemented.
- [x] `PropertyAdminAccess` model implemented.
- [x] `ReservationInquiry` model implemented.
- [x] `InquiryStatusHistory` model implemented.
- [x] `InquiryInternalNote` model implemented.
- [x] `InquiryRecipientGroup` model implemented.
- [x] `InquiryRecipient` model implemented.
- [x] `InquiryRoutingRule` model implemented.
- [x] `InquiryRoutingEvaluation` model implemented.
- [x] `EmailNotification` model implemented.
- [x] `SpamSignal` model implemented.
- [x] `FormIntent` model implemented.
- [x] `AuditLog` model implemented.
- [x] `AdminSessionAudit` model implemented.

## Security Data Model

- [x] Encrypted PII fields represented as JSONB envelopes.
- [x] Guest email HMAC field implemented.
- [x] Guest last name HMAC field implemented.
- [x] IP address hash field implemented.
- [x] Session hash field implemented.
- [x] PII plaintext fields avoided.
- [x] Audit log table implemented.
- [x] Form intent persistence table implemented.
- [x] Spam signal table implemented.

## Indexes and Constraints

- [x] Property Sanity ID unique.
- [x] Property slug unique.
- [x] Inquiry reference number unique.
- [x] Inquiry property/status/date indexes created.
- [x] Email HMAC index created.
- [x] Admin property access unique constraint created.
- [x] Form intent nonce unique.
- [x] Audit lookup indexes created.

## Repository Boundaries

- [x] Prisma singleton client created.
- [x] Property repository created.
- [x] Admin repository created.
- [x] Inquiry repository created.
- [x] Audit repository created.
- [x] Routing repository created.
- [x] Email repository created.

## Seed Structure

- [x] Phase 1 seed file created.
- [ ] Real Sanity property IDs confirmed.
- [ ] Production seed data reviewed.

## Verification Required

- [ ] Install dependencies.
- [ ] Run `pnpm --filter @bestone/database db:validate`.
- [ ] Run `pnpm --filter @bestone/database db:format`.
- [ ] Run `pnpm --filter @bestone/database db:generate`.
- [ ] Run initial migration against local/staging database.
- [ ] Run `pnpm type-check`.
- [ ] Confirm generated Prisma types align with shared DTOs.

## Gate Decision

Phase 3 status:

```text
Approved by user instruction: proceed.
```

Once approved, proceed to:

> Phase 4 — CMS Architecture
