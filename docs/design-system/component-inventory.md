# Component Inventory — Bestone Phase 5

## Purpose

This document lists the initial design-system primitives implemented in Phase 5.

## Implemented Package

```text
packages/ui
```

## Primitive Components

Implemented:

- `Button`
- `Badge`
- `Card`

## Form Components

Implemented:

- `Field`
- `Input`
- `Textarea`
- `Checkbox`

## Feedback Components

Implemented:

- `Skeleton`
- `EmptyState`
- `ErrorState`

## Editorial Components

Implemented:

- `EditorialSection`
- `ImageFrame`
- `PageShell`

## Development Reference Route

Created:

```text
apps/web/app/dev/design-system/page.tsx
```

This route displays:

- Color tokens.
- Typography examples.
- Button and badge states.
- Form states.
- Loading, empty, and error states.
- Editorial section rhythm.

## Production Rule

The development design-system route must be removed, protected, or blocked before production launch.

## Luxury UX Rule

Components must remain quiet, editorial, and restrained. Radix or any future primitive library may provide behavior, but Bestone visual styling must remain bespoke.
