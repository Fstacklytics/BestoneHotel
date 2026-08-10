# Service Layer Contract — Bestone Hotel Phase 6

## Purpose

The service layer is the only seam between UI code and data sources. During Phase 6, services return typed mock data with simulated latency. During later backend integration, implementations will swap to Sanity, Prisma, Supabase, Cloudinary, Resend, and Upstash without rewriting components.

## Implemented Public Services

Location:

```text
apps/web/lib/services
```

Implemented:

- `property.service.ts`
- `room.service.ts`
- `story.service.ts`
- `gallery.service.ts`
- `offering.service.ts`
- `inquiry.service.ts`
- `simulated-latency.ts`
- `index.ts`

## Implemented Admin Services

Location:

```text
apps/admin/lib/services
```

Implemented:

- `auth.service.ts`
- `admin-inquiry.service.ts`
- `admin-user.service.ts`
- `simulated-latency.ts`
- `index.ts`

## Mock Data Locations

```text
apps/web/lib/mocks/content-data.ts
apps/admin/lib/mocks/admin-data.ts
```

## Rules

1. Components must not import mock data directly.
2. Components must call services.
3. Services must return typed DTOs.
4. Services must simulate latency while in mock mode.
5. Services must expose edge cases such as empty collections, missing optional fields, coming-soon properties, and restricted admin access.
6. Backend integration must replace service internals, not component contracts.

## Future Swap Plan

| Mock Service               | Future Source                                        |
| -------------------------- | ---------------------------------------------------- |
| `property.service.ts`      | Sanity + operational property reference where needed |
| `room.service.ts`          | Sanity                                               |
| `story.service.ts`         | Sanity                                               |
| `gallery.service.ts`       | Sanity + Cloudinary delivery helpers                 |
| `offering.service.ts`      | Sanity                                               |
| `inquiry.service.ts`       | `/api/inquiries` secure API route                    |
| `auth.service.ts`          | Supabase Auth + app RBAC profile lookup              |
| `admin-inquiry.service.ts` | Prisma repositories + RBAC enforcement               |
| `admin-user.service.ts`    | Prisma repositories + Super Admin authorization      |

## Security Notes

- Mock admin services already use property-access helpers where relevant.
- Mock inquiry detail exposes masked PII only.
- Real PII decryption will be server-side only and audited.
- Mock services do not perform any booking, payment, availability, IBE, PMS, or GDS operation.
