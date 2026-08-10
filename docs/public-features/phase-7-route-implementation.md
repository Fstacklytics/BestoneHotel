# Phase 7 Public Route Implementation — Bestone Hotel

## Purpose

This document records the first public feature build pass. Public routes now use the mock service layer created in Phase 6.

## Implemented Public Shell

Created:

- `SiteHeader`
- `SiteFooter`
- `PublicShell`

The root web layout now wraps public pages with the public shell.

## Implemented Public Components

Created:

- `PropertyCard`
- `PropertyStatusBadge`
- `RoomCard`
- `StoryCard`
- `ReserveCta`
- `InquiryFormShell`
- `CtaLink`

## Implemented Pages

Implemented with service-backed mock data:

- Homepage.
- Collection page.
- Hotels index.
- Stories index.
- Story detail.
- Property landing.
- Room catalog.
- Room detail.
- Dining page.
- Experiences page.
- Gallery page.
- Wellness page.
- Events/weddings page.
- Brand reserve page.
- Property reserve page.

## Property-Scoped Theme Injection

Implemented in:

```text
apps/web/app/hotels/[propertySlug]/layout.tsx
```

The layout fetches property identity through the service layer and injects CSS custom properties server-side.

## No-IBE Boundary

All reservation CTAs point only to manual inquiry routes:

- `/reserve`
- `/hotels/[propertySlug]/reserve`

No page calls availability, payment, booking, PMS, GDS, or IBE services.

## Loading States

Created:

- `apps/web/app/loading.tsx`
- `apps/web/app/hotels/[propertySlug]/loading.tsx`

## Remaining Public Build Work

Future phases/passes should add:

- CMS-backed Portable Text rendering.
- Real Cloudinary image components.
- Property sub-navigation.
- Mobile menu overlay.
- Cookie consent.
- Gallery lightbox.
- Full inquiry form behavior.
- SEO structured data.
- Legal/static page final content.
