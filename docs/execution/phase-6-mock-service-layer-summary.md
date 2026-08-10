# Phase 6 Mock & Service Layer Summary — Bestone Hotel

## Status

Phase 6 mock and service layer has been implemented.

## Public Web Services

Created:

```text
apps/web/lib/services
```

Services:

- Property service.
- Room service.
- Story service.
- Gallery service.
- Offering service.
- Inquiry mock submission service.
- Simulated latency helper.

## Public Mock Data

Created:

```text
apps/web/lib/mocks/content-data.ts
```

Includes:

- Properties.
- Rooms.
- Images.
- Stories.
- Gallery collections.
- Dining venues.
- Experiences.

## Admin Services

Created:

```text
apps/admin/lib/services
```

Services:

- Mock auth service.
- Admin inquiry service.
- Admin user service.
- Simulated latency helper.

## Admin Mock Data

Created:

```text
apps/admin/lib/mocks/admin-data.ts
```

Includes:

- Super Admin.
- Property Manager.
- Reservations Agent.
- Content Editor.
- Property-scoped inquiries.
- Masked PII.
- Audit event examples.

## Mock Auth Hook

Created:

```text
apps/admin/lib/auth/use-mock-auth.ts
```

## Shared Type Expansion

Created:

```text
packages/types/src/content.ts
```

Updated:

```text
packages/types/src/index.ts
```

## Documentation Created

Created:

```text
docs/services/service-layer-contract.md
docs/services/mock-data-quality.md
docs/services/state-management-boundaries.md
```

## Deliberate Non-Implementation

The following are deferred:

- Real Sanity queries.
- Real Prisma service implementations.
- Real Supabase auth.
- Real inquiry API submission.
- Real admin API calls.
- TanStack Query integration.
- Zustand or other client store setup.
- Any IBE, PMS, GDS, payment, booking, live rate, or live availability integration.

## Next Phase

After Phase 6 review, proceed to:

> Phase 7 — Public Feature Build
