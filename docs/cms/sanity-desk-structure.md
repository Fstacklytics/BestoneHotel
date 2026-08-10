# Sanity Desk Structure — Bestone Hotel

## Implemented Location

```text
apps/studio/structure/desk-structure.ts
```

## Structure

The Studio desk is organized as:

```text
Bestone Content
├── Brand Settings
├── Properties
├── Rooms & Suites
├── Dining Venues
├── Experiences
├── Wellness
├── Events & Weddings
├── Gallery Collections
├── Stories
└── Legal Pages
```

## Rationale

This mirrors the Bestone content operating model:

- Brand-level settings are managed separately.
- Properties are the primary microsite parent entity.
- Rooms and offerings remain top-level documents to support independent publishing and ISR revalidation.
- Legal pages remain explicit and reviewable.

## Future Enhancements

Future desk improvements may include:

- Property-scoped filtered lists.
- Editorial workflow views.
- Validation dashboards.
- Singleton enforcement helpers.
- Role-aware desk customizations.

These are not required for the current scaffold but are compatible with the current structure.
