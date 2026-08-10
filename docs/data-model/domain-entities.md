# Domain Entities — Bestone Hotel Phase 1

## Purpose

This document defines the domain model for Bestone Hotel Phase 1. It separates public CMS content, operational inquiry data, security data, and future IBE-readiness placeholders.

## Public Content Domain

### BrandSettings

Global brand configuration.

Owns:

- Brand name.
- Global navigation.
- Footer.
- Default SEO.
- Homepage feature curation.
- Social links.
- Default inquiry CTA copy.

Source of truth: Sanity.

### Property

A Bestone hotel property operating as a microsite inside the brand macro-site.

Owns:

- Display name.
- Slug.
- Status.
- Location.
- Timezone.
- Currency.
- Visual identity.
- Hero media.
- Brand narrative.
- Story blocks.
- Amenities.
- Inquiry display configuration.
- SEO metadata.
- Future IBE mapping placeholders.

Source of truth:

- Sanity for content.
- PostgreSQL for operational reference and access control.

### RoomSuite

A room, suite, villa, residence, or penthouse belonging to a property.

Owns:

- Parent property.
- Room name.
- Slug.
- Category.
- Description.
- Gallery.
- Occupancy.
- Size.
- Bed configuration.
- Static display rate.
- Amenities.
- Future IBE room type placeholders.

Source of truth: Sanity.

### DiningVenue

A property-level dining outlet.

Source of truth: Sanity.

### Experience

A property-level curated experience.

Source of truth: Sanity.

### WellnessOffering

Spa, treatment, ritual, facility, or wellness program.

Source of truth: Sanity.

### EventSpace

Private event, wedding, or meeting space.

Source of truth: Sanity.

### GalleryCollection

Property media collection grouped by category.

Source of truth: Sanity and Cloudinary.

### Story

Editorial brand story.

Source of truth: Sanity.

### LegalPage

Privacy, terms, cookie policy, accessibility statement.

Source of truth: Sanity or static Markdown depending final legal process.

## Operational Inquiry Domain

### ReservationInquiry

Primary manual lead capture record.

Owns:

- Reference number.
- Target property.
- Optional target room.
- Stay details.
- Guest PII.
- Compliance data.
- Attribution.
- Status.
- Routing result.
- Spam/risk score summary.

Source of truth: PostgreSQL.

### InquiryStatusHistory

Immutable status transition log.

Source of truth: PostgreSQL.

### InquiryInternalNote

Staff-only note linked to inquiry.

Source of truth: PostgreSQL.

### InquiryAssignment

Assignment of inquiry to reservations staff.

Source of truth: PostgreSQL.

### InquiryRoutingRule

Declarative routing policy for matching inquiries to recipient groups.

Source of truth: PostgreSQL.

### InquiryRecipientGroup

Named group such as Aspen Reservations, Events Team, or VIP Desk.

Source of truth: PostgreSQL.

### InquiryRecipient

Email recipient within a group.

Source of truth: PostgreSQL.

### EmailNotification

Log of guest and staff transactional emails.

Source of truth: PostgreSQL.

## Security Domain

### AdminUserProfile

Application profile mapped to Supabase Auth identity.

Source of truth: PostgreSQL.

### PropertyAdminAccess

Many-to-many mapping between admins and properties.

Source of truth: PostgreSQL.

### AuditLog

Immutable system and admin audit trail.

Source of truth: PostgreSQL.

### SpamSignal

Non-PII risk signal record for inquiry submissions.

Source of truth: PostgreSQL.

### FormIntent

Server-issued signed inquiry form session record.

Source of truth: PostgreSQL or Redis depending implementation detail.

### AdminSessionAudit

Tracks admin login, logout, MFA, failed access, and suspicious sessions.

Source of truth: PostgreSQL.

## Future IBE-Readiness Domain

The following are placeholders only in Phase 1:

### IBEConfiguration

Future property-level IBE vendor configuration.

Phase 1 status: Not implemented as active functionality.

### IBEAdapter

Future service interface for availability, rates, reservations, cancellations.

Phase 1 status: Not implemented.

### IBE Mapping Fields

Allowed as nullable fields:

- `ibePropertyCode`
- `pmsPropertyId`
- `ibeRoomTypeCode`
- `ibeRatePlanCode`
- `ibePackageCodes`

These fields must not be used to call external booking systems in Phase 1.

## Inquiry Status Model

Approved statuses:

1. `submitted`
2. `acknowledged`
3. `under_review`
4. `responded`
5. `awaiting_guest`
6. `converted`
7. `lost`
8. `duplicate`
9. `spam`

All status changes must be logged in `InquiryStatusHistory` and `AuditLog`.

## Domain Boundary Rules

1. Guest PII never enters Sanity.
2. CMS content does not authorize admin access.
3. Public app cannot import admin authorization logic directly.
4. UI components cannot own data-fetching source details.
5. Future IBE placeholders cannot produce Phase 1 booking behavior.
