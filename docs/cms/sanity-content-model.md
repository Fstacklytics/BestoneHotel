# Sanity Content Model — Bestone Hotel Phase 4

## Purpose

This document records the Phase 4 Sanity CMS architecture. Sanity owns public editorial content only. Guest PII and operational inquiry records remain exclusively in PostgreSQL.

## Implemented Studio Location

```text
apps/studio
```

## Implemented Schema Registry

```text
apps/studio/schemas/index.ts
```

## Content Hierarchy

```text
Brand Macro-site
└── Property Micro-site
    ├── Rooms / Suites
    ├── Dining Venues
    ├── Experiences
    ├── Wellness Offerings
    ├── Event Spaces
    ├── Gallery Collections
    └── Editorial Story Blocks
```

## Object Schemas

Implemented:

- `seoFields`
- `captionedImage`
- `heroMedia`
- `visualIdentity`
- `ctaBlock`
- `amenityCategory`
- `displayRate`
- `propertyLocation`
- `navigationItem`
- `storyBlock`

## Document Schemas

Implemented:

- `brandSettings`
- `property`
- `roomSuite`
- `diningVenue`
- `experience`
- `wellnessOffering`
- `eventSpace`
- `galleryCollection`
- `story`
- `legalPage`

## Phase 1 IBE Boundary in CMS

The CMS includes inactive future-readiness fields:

- `ibePropertyCode`
- `pmsPropertyId`
- `bookingMode`
- `ibeRoomTypeCode`
- `ibeRatePlanCode`
- `ibePackageCodes`
- `futureDiningBookingCode`
- `futureExperienceCode`
- `futureSpaBookingCode`
- `futureEventCode`

Validation requires Phase 1 booking mode to remain:

```text
manualInquiry
```

Global IBE mode must remain:

```text
disabled
```

These fields prepare mapping data without activating booking behavior.

## PII Boundary

Sanity must never contain:

- Guest names.
- Guest emails.
- Guest phone numbers.
- Guest special requests.
- Inquiry records.
- Admin operational notes.
- Payment information.

## Static Rate Rule

Room rates in Sanity are display-only. The `displayRate` object includes a required disclaimer field. Editors must not imply confirmed availability.

## Media Rule

Every meaningful image requires alt text through `captionedImage` or `heroMedia`.

## Editorial Layout Rule

Property pages and stories use `storyBlock` to compose editorial layouts. This supports bespoke layouts without exposing raw HTML to editors.
