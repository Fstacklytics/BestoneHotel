# Prisma Schema Implementation — Bestone Hotel Phase 3

## Purpose

This document records the Phase 3 implementation of the operational PostgreSQL schema using Prisma.

## Implemented Schema Location

```text
packages/database/prisma/schema.prisma
```

## Scope

The implemented schema covers operational Phase 1 data only:

- Property operational references.
- Property inquiry configuration.
- Admin profiles.
- Property-scoped admin access.
- Reservation inquiries.
- Inquiry status history.
- Internal notes.
- Routing groups, recipients, rules, and evaluations.
- Email notification logs.
- Spam signals.
- Form intents.
- Audit logs.
- Admin session audit events.

## Deliberate Exclusions

The schema does not implement:

- IBE configuration tables.
- Live availability tables.
- Payment tables.
- Booking confirmation tables.
- Guest accounts.
- PMS/GDS synchronization tables.

Future IBE activation remains additive and must be introduced through a separate ADR and migration.

## PII Storage Decision

The Phase 0 ERD represented encrypted PII as `bytea`. During Prisma implementation, encrypted PII was implemented as `Json @db.JsonB` because the application-layer AES-256-GCM payload is an envelope containing:

- Algorithm.
- Key version.
- IV.
- Ciphertext.
- Auth tag.

This makes key rotation and decryption metadata explicit without requiring multiple database columns per encrypted field.

## Encrypted Fields

Encrypted JSONB fields include:

- `guestFirstNameEncrypted`
- `guestLastNameEncrypted`
- `guestEmailEncrypted`
- `guestPhoneEncrypted`
- `preferredContactTimeEncrypted`
- `specialRequestsEncrypted`
- `noteEncrypted`

## Blind Index Fields

Fields used for exact-match lookup without plaintext:

- `guestEmailHmac`
- `guestLastNameHmac`
- `ipAddressHash`
- `sessionHash`
- `userAgentHash`

## Index Strategy

Primary indexes were implemented for:

- Property lookup by slug and Sanity ID.
- Inquiry lookup by property.
- Inquiry filtering by status.
- Inquiry ordering by submitted date.
- Duplicate detection by email HMAC.
- Stay-date filtering.
- Admin property access.
- Audit log filtering by actor, action, resource, property, inquiry, and date.
- Spam signal analysis by IP hash, classification, and date.

## Repository Boundary

Repository classes were created under:

```text
packages/database/src/repositories
```

Initial repositories:

- `PropertyRepository`
- `AdminRepository`
- `InquiryRepository`
- `AuditRepository`
- `RoutingRepository`
- `EmailRepository`

These repositories are early boundaries. They prevent application code from scattering Prisma calls directly throughout UI or route components.

## Prisma Commands

From the database package:

```bash
pnpm --filter @bestone/database db:validate
pnpm --filter @bestone/database db:format
pnpm --filter @bestone/database db:generate
pnpm --filter @bestone/database db:migrate
pnpm --filter @bestone/database db:studio
```

## Seed Structure

Initial seed structure exists at:

```text
packages/database/src/seed/phase1-seed.ts
```

It currently seeds an initial operational property reference and is intentionally minimal until actual Sanity property IDs are confirmed.
