# ADR 0002 — Phase 1 No-IBE Boundary and Future Readiness

## Status

Proposed for Phase 0 approval.

## Context

Bestone Hotel Phase 1 is a brand-first, editorial, manual-inquiry MVP. It must avoid all booking-engine dependencies while being structurally ready for Phase 2 IBE integration.

## Decision

Phase 1 will not include:

- Internet Booking Engine integration.
- PMS integration.
- GDS integration.
- Payment processing.
- Live availability lookup.
- Live pricing lookup.
- Booking confirmation generation.
- Third-party booking widgets.
- Embedded booking iframes.
- Redirects to booking engines.
- Reservation modification or cancellation flows.
- Guest accounts for reservation management.

The term **Reserve** in Phase 1 means:

> Submit a secure manual reservation inquiry to the Bestone reservations team.

It does not mean instant booking.

## Approved Phase 1 Reservation Experience

Allowed:

- Brand-level inquiry form at `/reserve`.
- Property-prefilled inquiry form at `/hotels/[propertySlug]/reserve`.
- Room-prefilled inquiry journey from room detail pages.
- Static display-only starting rates with disclaimer.
- Guest confirmation of inquiry receipt.
- Staff notification email.
- Admin inquiry workflow.
- Manual status management.

Required disclaimer when static rates appear:

> Rates are indicative and subject to availability. Please submit an inquiry and our reservations team will confirm current options.

## IBE-Readiness Strategy

The architecture will be prepared through inactive fields and abstraction boundaries.

### CMS Placeholder Fields

Properties may include:

- `ibePropertyCode: string | null`
- `pmsPropertyId: string | null`
- `bookingMode: "manualInquiry" | "ibeEnabled"`

Rooms may include:

- `ibeRoomTypeCode: string | null`
- `ibeRatePlanCode: string | null`
- `ibePackageCodes: string[] | null`

In Phase 1:

- All IBE fields remain null or inactive.
- `bookingMode` must be `manualInquiry`.

### UI Abstraction

Public CTAs must be implemented through semantic reservation components rather than hardcoded booking logic.

Phase 1 behavior:

- `ReservationCTA` routes to inquiry form.

Future behavior:

- `ReservationCTA` may route to availability/booking when `bookingMode` becomes `ibeEnabled`.

### Future Adapter Boundary

A future `packages/ibe` may implement vendor adapters such as:

- SynXis.
- Mews.
- SiteMinder.
- Cloudbeds.
- OPERA Cloud.

Phase 1 must not create or call that package.

## Security and Product Reasoning

Excluding IBE in Phase 1 reduces:

- Payment exposure.
- Availability accuracy risk.
- Vendor integration risk.
- Data synchronization complexity.
- Support burden.
- Attack surface.

This follows:

- Attack Surface Reduction.
- Economy of Mechanism.
- Secure by Default.
- Separation of Concerns.

## Validation Rules

The codebase must pass these checks before launch:

- No references to live booking endpoints.
- No external booking script included.
- No payment form fields.
- No card data fields.
- No booking confirmation language.
- No availability API route.
- No IBE credentials in environment variables.
- No user-facing copy implying guaranteed reservation.

## Consequences

### Positive

- Faster launch.
- Cleaner UX.
- Lower risk.
- Stronger brand storytelling focus.
- Future integration can be added deliberately.

### Tradeoff

- Reservations team must manually process inquiries.
- Guests cannot instantly confirm bookings in Phase 1.

## Final Boundary Statement

Bestone Phase 1 is an inquiry-led luxury hospitality platform. It is not a booking engine. Every implementation decision must preserve that distinction.
