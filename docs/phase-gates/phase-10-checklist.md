# Phase 10 Gate Checklist — Backend/CMS Integration Swap

## Status

Phase 10 backend/CMS integration swap initiated. Pending verification and approval.

## CMS Integration

- [x] Sanity client boundary created.
- [x] GROQ query layer created.
- [x] Runtime response guards created.
- [x] Property service attempts Sanity reads.
- [x] Room service attempts Sanity reads.
- [x] Story service attempts Sanity reads.
- [x] Gallery service attempts Sanity reads.
- [x] Offering service attempts Sanity reads.
- [x] Mock fallback preserved.

## Revalidation

- [x] Revalidation route implemented.
- [x] HMAC signature validation implemented.
- [x] Document-type route mapping implemented.
- [x] Sanity content tag revalidation included.

## Media

- [x] Cloudinary helper created.
- [x] Hero preset created.
- [x] Card preset created.
- [x] Gallery preset created.
- [x] Thumbnail preset created.
- [x] LQIP preset created.

## Admin Backend Path

- [x] Admin profile Prisma mapping path created.
- [x] Admin inquiry Prisma list path created.
- [x] Mock admin UI remains stable.
- [ ] Supabase Auth session integration implemented.
- [ ] Admin middleware implemented.
- [ ] PII decryption service implemented.

## Boundaries

- [x] Components do not import Sanity directly.
- [x] Components do not import Prisma directly.
- [x] Mock fallback remains available.
- [x] No IBE integration introduced.
- [x] No live rate integration introduced.
- [x] No live availability integration introduced.
- [x] No payment integration introduced.

## Verification Required

- [ ] Install dependencies.
- [ ] Configure Sanity project ID and dataset.
- [ ] Run `pnpm --filter @bestone/web type-check`.
- [ ] Run `pnpm --filter @bestone/web build`.
- [ ] Run `pnpm --filter @bestone/admin type-check`.
- [ ] Test CMS content fallback behavior.
- [ ] Test Sanity webhook signature validation.
- [ ] Test revalidation with a signed webhook payload.
- [ ] Verify public pages render from CMS when content exists.

## Gate Decision

Phase 10 status:

```text
Approved by user instruction: proceed.
```

Once approved, proceed to:

> Phase 11 — Design & UX Review Gate
