# Editorial Validation Rules — Bestone Hotel CMS

## Purpose

This document defines editorial validation rules for the Bestone Sanity Studio.

## Required Content Rules

### Property

Required:

- Display name.
- Legal name.
- Slug.
- Status.
- Tagline.
- Short description.
- Visual identity.
- Location.
- Hero media.
- Brand narrative.
- Booking mode set to `manualInquiry` in Phase 1.

### Room / Suite

Required:

- Property reference.
- Name.
- Slug.
- Category.
- Short description.
- Full description.
- Maximum adults.
- Maximum children.
- Hero image.

### Media

Required:

- Meaningful image alt text.
- Hero fallback image.
- Captions where editorial context is important.

### Legal Pages

Required:

- Page type.
- Title.
- Slug.
- Last reviewed date.
- Body content.

## Static Rate Rules

Static display rates are allowed only when:

- Clearly marked as display-only.
- A disclaimer is present.
- Copy does not imply live availability.

## Future Integration Fields

Fields labeled as future integration placeholders must remain empty/inactive unless Phase 2 integration is approved through a separate phase gate.

## Forbidden CMS Content

Do not store:

- Guest inquiry data.
- Guest PII.
- Internal notes.
- Payment details.
- Booking confirmations.
- API credentials.
- Secret keys.

## Tone and Luxury UX Rules

Editors should prefer:

- Precise language.
- Quiet confidence.
- Property-specific storytelling.
- Sensory but restrained copy.
- Clear manual inquiry language.

Editors should avoid:

- Urgency patterns.
- Booking-engine language in Phase 1.
- Generic hotel template copy.
- Unsupported claims.
- Placeholder text.
