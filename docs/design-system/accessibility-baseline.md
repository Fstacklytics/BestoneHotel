# Accessibility Baseline — Bestone Design System

## Purpose

The design system must support WCAG 2.1 AA from the foundation rather than as a final audit patch.

## Current Baseline Controls

Implemented:

- Visible focus styling.
- Semantic form labels through `Field`.
- Error text support.
- Reduced-motion CSS handling.
- Required image alt text in CMS schemas.
- Accessible color tokens for text-level bronze accents.

## Required Component States

Every interactive component must support:

- Default.
- Hover.
- Focus-visible.
- Active where relevant.
- Disabled.
- Loading where relevant.
- Error where relevant.

## Color Contrast Rules

- Small text must not use decorative copper if contrast is insufficient.
- Use `accent-readable` for text-level accent treatment.
- Use `accent` primarily for decorative rules, surfaces, and non-text emphasis.

## Motion Rules

Reduced-motion users must not lose content or functionality. Video heroes, transitions, and reveals must fall back to static states.

## Verification Pending

Full accessibility testing requires dependency installation and browser execution:

```bash
pnpm install
pnpm build
```

Future QA phases must include:

- Axe checks.
- Keyboard navigation.
- Screen reader smoke tests.
- Mobile zoom checks.
- Color contrast validation.
