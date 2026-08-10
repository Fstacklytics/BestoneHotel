# Sanity Revalidation Map — Bestone Hotel

## Purpose

This document defines which public routes must be revalidated when CMS documents are published. Runtime HMAC webhook implementation will occur in a later integration phase.

## Webhook Security Requirements

Every Sanity webhook must be protected by:

- HMAC-SHA256 signature validation.
- Timestamp freshness check.
- Replay protection where feasible.
- Structured audit logging.

## Revalidation Map

| Sanity Type         | Affected Routes / Tags                                                                                                             |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `brandSettings`     | `/`, global navigation, footer, sitemap                                                                                            |
| `property`          | `/`, `/collection`, `/hotels`, `/hotels/[propertySlug]`, all property subroutes, sitemap                                           |
| `roomSuite`         | `/hotels/[propertySlug]`, `/hotels/[propertySlug]/rooms-and-suites`, `/hotels/[propertySlug]/rooms-and-suites/[roomSlug]`, sitemap |
| `diningVenue`       | `/hotels/[propertySlug]`, `/hotels/[propertySlug]/dining`                                                                          |
| `experience`        | `/hotels/[propertySlug]`, `/hotels/[propertySlug]/experiences`                                                                     |
| `wellnessOffering`  | `/hotels/[propertySlug]`, `/hotels/[propertySlug]/wellness`                                                                        |
| `eventSpace`        | `/hotels/[propertySlug]`, `/hotels/[propertySlug]/events-and-weddings`                                                             |
| `galleryCollection` | `/hotels/[propertySlug]`, `/hotels/[propertySlug]/gallery`                                                                         |
| `story`             | `/`, `/stories`, `/stories/[storySlug]`, sitemap                                                                                   |
| `legalPage`         | Corresponding legal route, sitemap                                                                                                 |

## Phase 1 Caching Alignment

The public app route strategy remains:

- Brand and static pages: SSG/ISR.
- Property pages: ISR.
- Room pages: ISR.
- Inquiry form: dynamic due to signed form intent.
- Admin routes: dynamic/no-store.

## No-IBE Constraint

Webhook revalidation must never trigger booking, rate, availability, PMS, GDS, or payment synchronization in Phase 1.
