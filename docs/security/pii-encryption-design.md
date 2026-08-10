# PII Encryption Design — Bestone Hotel

## Purpose

Bestone collects high-sensitivity guest inquiry information. Phase 1 must encrypt guest PII before persistence and expose plaintext only after server-side authorization.

## Algorithm

Selected primitive:

```text
AES-256-GCM
```

Rationale:

- Authenticated encryption.
- Standard, vetted primitive.
- Provides confidentiality and integrity.
- Supported by Node.js crypto.

## Implemented Package Boundary

Server-only module:

```text
@bestone/security/server
```

Initial implementation file:

```text
packages/security/src/server/pii-crypto.ts
```

## Encrypted Payload Shape

The encrypted payload contains:

- Algorithm.
- Key version.
- IV.
- Ciphertext.
- Auth tag.

This supports future key rotation and safe decryption.

## Key Requirements

- `PII_ENCRYPTION_KEY_BASE64` must decode to exactly 32 bytes.
- `PII_ENCRYPTION_KEY_VERSION` must be a positive integer.
- Key version must be stored with encrypted payloads.
- Key rotation requires a migration plan.

## Fields Requiring Encryption

Minimum Phase 1 encryption list:

- Guest first name.
- Guest last name.
- Guest email.
- Guest phone.
- Preferred contact time if free-form.
- Special requests.
- Internal notes if potentially guest-sensitive.

## Blind Indexing

Exact-match lookup uses HMAC rather than plaintext.

Required blind indexes:

- `guestEmailHmac`
- `guestLastNameHmac`
- `ipAddressHash`
- `sessionHash`

## Logging Rules

Never log:

- Plaintext email.
- Plaintext phone.
- Plaintext names.
- Plaintext special requests.
- Raw encrypted payloads in application logs.
- Encryption keys.
- HMAC peppers.

## Decryption Rules

PII decryption is allowed only when:

1. Admin is authenticated.
2. MFA is satisfied.
3. Admin profile is active.
4. Role permits the action.
5. Property access permits the inquiry.
6. PII view is audit logged.

## Rotation Strategy

Future rotation sequence:

1. Add new key with incremented version.
2. Write new records with new version.
3. Background migration decrypts old payloads and re-encrypts with new key.
4. Verify migration count.
5. Retire old key after retention window.

Blind-index pepper rotation is more complex and requires reindexing. It must not be performed casually.
