# Query Access Patterns — Bestone Hotel Phase 1

## Purpose

This document maps major screens and operations to their required data access patterns. It exists to validate the schema before implementation and to prevent expensive or unsafe query designs.

## Public Homepage `/`

### Data Needed

- Brand settings.
- Homepage hero media.
- Featured properties.
- Brand narrative blocks.
- Featured editorial story.
- Inquiry CTA copy.
- SEO metadata.

### Source

Sanity CDN.

### Rendering

SSG/ISR with 60-second revalidation.

### Security

Published content only. No PII. No operational DB access required.

## Collection Page `/collection` or `/hotels`

### Data Needed

- All published properties.
- Property status.
- Hero image.
- Location summary.
- Tagline.
- Sort order.

### Source

Sanity CDN.

### Rendering

SSG/ISR with 120-second revalidation.

### Security

Coming-soon and seasonal-closure states must be reflected in UX. Archived properties excluded.

## Property Landing `/hotels/[propertySlug]`

### Data Needed

- Property by slug.
- Visual identity.
- Hero media.
- Location.
- Story blocks.
- Featured rooms.
- Featured dining.
- Featured experiences.
- Wellness preview.
- Gallery teaser.
- Inquiry CTA config.
- SEO metadata.

### Source

Sanity CDN.

### Rendering

ISR with 60-second revalidation.

### Security

Published content only. If status is coming soon, restrict deep navigation according to business rules.

## Room Catalog `/hotels/[propertySlug]/rooms-and-suites`

### Data Needed

- Property by slug.
- Rooms belonging to property.
- Room hero image.
- Category.
- Occupancy.
- Size.
- Static display rate.
- Sort order.

### Source

Sanity CDN.

### Rendering

ISR with 120-second revalidation.

### Security

Room must belong to property. Static rates require disclaimer. No availability call.

## Room Detail `/hotels/[propertySlug]/rooms-and-suites/[roomSlug]`

### Data Needed

- Property by slug.
- Room by slug and property reference.
- Gallery.
- Amenities.
- Static rate.
- Room-specific inquiry prefill values.
- Similar rooms if curated.
- SEO metadata.

### Source

Sanity CDN.

### Rendering

ISR with 120-second revalidation.

### Security

Validate room-property relationship. No live rates. No IBE.

## Inquiry Form `/reserve` and `/hotels/[propertySlug]/reserve`

### Data Needed

- Active inquiry-eligible properties.
- Optional selected property.
- Optional selected room.
- Property visual context if property-scoped.
- Server-issued form intent.

### Source

Sanity for property/room metadata. Server for form intent.

### Rendering

Dynamic for signed form intent. Do not cache user/session-specific form intent.

### Security

- CSRF token.
- Signed form intent.
- Honeypot field generation.
- Turnstile token support.

## Submit Inquiry `POST /api/inquiries`

### Data Needed

- Valid submitted payload.
- Property operational record.
- Optional room validation via CMS or safe metadata lookup.
- Duplicate lookup by guest email HMAC + property + check-in.
- Routing rules.
- Recipient groups.

### Source

PostgreSQL for operational data. Sanity for room/property relationship if not denormalized. Redis for rate limiting.

### Persistence

Transactional PostgreSQL write.

### Security

Full inquiry pipeline required: validation, anti-spam, rate limit, duplicate detection, encryption, audit.

## Admin Dashboard `/dashboard`

### Data Needed

- Authenticated admin profile.
- Assigned property IDs.
- Inquiry counts by status.
- Recent inquiries.
- Monthly totals.
- SLA/response metrics if available.

### Source

PostgreSQL.

### Rendering

Dynamic, authenticated, `no-store`.

### Security

Server-side role and property mediation.

## Admin Inquiry List `/inquiries`

### Data Needed

- Admin profile and property access.
- Paginated inquiries for allowed properties.
- Filters: property, status, submitted date, check-in date.
- Search by reference number or HMAC-backed exact fields where supported.

### Source

PostgreSQL.

### Rendering

Dynamic, authenticated, `no-store`.

### Security

Do not decrypt full PII for list view unless required. Use masked values where possible.

## Admin Inquiry Detail `/inquiries/[inquiryId]`

### Data Needed

- Inquiry.
- Decrypted PII.
- Status history.
- Internal notes.
- Assignment.
- Email logs.
- Audit logs.

### Source

PostgreSQL.

### Rendering

Dynamic, authenticated, `no-store`.

### Security

- Check property access before retrieval.
- Log PII view.
- Never expose encrypted raw blobs to client.

## Admin Status Update

### Data Needed

- Admin profile.
- Inquiry property.
- Current status.
- Requested next status.
- Allowed transition matrix.

### Source

PostgreSQL.

### Persistence

Transaction:

1. Update inquiry status.
2. Insert status history.
3. Insert audit log.

### Security

Complete mediation on every mutation.

## CSV Export

### Data Needed

- Admin profile.
- Requested filters.
- Export permission.
- Inquiry rows.
- Optional PII depending role.

### Source

PostgreSQL.

### Rendering

Server-generated file response, no public storage.

### Security

- Super Admin required for PII export.
- Export event audited.
- Filters stored in audit metadata.

## CMS Revalidation Webhook `/api/revalidate`

### Data Needed

- Webhook payload.
- HMAC signature.
- Content type.
- Document ID/slug.

### Source

Sanity webhook.

### Operation

Revalidate affected tags/routes.

### Security

Reject invalid signatures, stale timestamps, and replay attempts.
