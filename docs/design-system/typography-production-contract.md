# Bestone Typography Production Contract

## Purpose

Typography is a brand infrastructure layer for Bestone Hotel. It must match approved custom mockups and must not fall back to generic hospitality styling in production.

## Production Font Strategy

Production must use approved, licensed `.woff2` files loaded through `next/font/local`.

Font asset locations:

```text
apps/web/assets/fonts
apps/admin/assets/fonts
```

Expected production families:

| Role      | Family                         | Weights  |
| --------- | ------------------------------ | -------- |
| Display   | Approved Bestone display serif | 300, 400 |
| Body      | Approved Bestone text face     | 400, 500 |
| Accent/UI | Approved Bestone UI sans       | 500, 600 |

## Implementation Target

Create:

```text
apps/web/app/fonts.ts
apps/admin/app/fonts.ts
```

The implementation should use `next/font/local` and expose CSS variables:

```text
--font-display
--font-body
--font-accent
```

These variables are already consumed by Tailwind and global CSS.

## Semantic Tailwind Typography

Semantic font-size tokens have been added to the Tailwind configuration:

- `text-editorial-hero`
- `text-editorial-title`
- `text-editorial-section`
- `text-body-editorial`
- `text-caption-luxury`
- `text-eyebrow`
- `text-cta`

Components should migrate from arbitrary text utilities to these semantic tokens where mockup precision is required.

## Kerning / Tracking Rules

| Role            | Line-height | Letter-spacing | Weight |
| --------------- | ----------: | -------------: | -----: |
| Hero H1         |         0.9 |       -0.045em |    300 |
| Editorial title |         1.0 |       -0.035em |    300 |
| Section heading |        1.04 |        -0.03em |    300 |
| Body editorial  |        1.75 |              0 |    400 |
| Caption luxury  |        1.55 |         0.02em |    400 |
| Eyebrow         |         1.4 |         0.20em |    600 |
| CTA             |         1.0 |         0.13em |    600 |

## Acceptance Criteria

- No production route depends on Georgia/Arial as its intended primary brand typography.
- Approved font files are self-hosted or loaded through `next/font/local`.
- Only approved weights are loaded.
- CLS remains within performance targets after font loading.
- Safari/iOS font rendering is reviewed.
- Components use semantic typography utilities for critical type roles.
