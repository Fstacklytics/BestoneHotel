# Backend/CMS Integration Swap — Bestone Hotel Phase 10

## Purpose

Phase 10 begins replacing mock service internals with real backend and CMS data sources while preserving page and component contracts.

## Public CMS Integration

Created:

```text
apps/web/lib/cms/sanity-client.ts
apps/web/lib/cms/sanity-queries.ts
apps/web/lib/cms/sanity-mappers.ts
apps/web/lib/cms/index.ts
```

## Public Services Updated

Updated service internals:

- `property.service.ts`
- `room.service.ts`
- `story.service.ts`
- `gallery.service.ts`
- `offering.service.ts`

These services now attempt Sanity reads when Sanity environment variables are configured. If Sanity is not configured or does not return usable content, they fall back to Phase 6 mock data.

## Service Contract Preserved

Pages and components continue calling the same service functions:

- `getAllProperties()`
- `getPropertyBySlug()`
- `getRoomsByPropertySlug()`
- `getRoomByPropertyAndSlug()`
- `getStories()`
- `getStoryBySlug()`
- `getDiningVenuesByPropertySlug()`
- `getExperiencesByPropertySlug()`
- `getGalleryCollectionsByPropertySlug()`

No page/component rewrite is required.

## Admin Integration Path

Created server integration path files:

```text
apps/admin/lib/server/admin-profile.ts
apps/admin/lib/server/admin-inquiry-data.ts
```

These establish the path from mock admin services toward Prisma-backed admin data and Supabase-authenticated profiles.

## Revalidation Webhook

Updated:

```text
apps/web/app/api/revalidate/route.ts
```

The revalidation route now supports:

- Raw body signature validation.
- HMAC-SHA256 verification.
- Content-type-based route revalidation.
- Sanity document type mapping.

## Media Integration

Created:

```text
apps/web/lib/media/cloudinary.ts
apps/web/lib/media/index.ts
```

This defines Cloudinary delivery presets for:

- Hero images.
- Cards.
- Gallery images.
- Thumbnails.
- LQIP placeholders.

## No-IBE Boundary

No booking, availability, payment, PMS, GDS, or IBE integration was introduced. Phase 10 integrates content and operational data boundaries only.
