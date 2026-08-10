# Bestone Design Tokens — Phase 5

## Purpose

The Bestone design system uses semantic tokens rather than raw visual values inside components. This supports property-level theming, light/dark modes, and long-term brand consistency.

## Token Sources

Implemented in:

```text
packages/ui/src/tokens
apps/web/styles/tokens.css
apps/admin/styles/tokens.css
```

## Color Strategy

The custom bronze/copper accent seed is:

```text
#CD7F32
```

The implementation uses it as a restrained luxury accent, not as a dominant interface color.

## Light Mode Tokens

| Token                      | Role                                     |
| -------------------------- | ---------------------------------------- |
| `--color-surface`          | Warm ivory page background.              |
| `--color-surface-elevated` | Cards and elevated surfaces.             |
| `--color-surface-subtle`   | Quiet editorial panels.                  |
| `--color-text-primary`     | Espresso primary text.                   |
| `--color-text-secondary`   | Warm secondary text.                     |
| `--color-accent`           | Decorative copper accent.                |
| `--color-accent-readable`  | Accessible bronze for text and controls. |
| `--color-accent-soft`      | Soft selected or highlighted state.      |
| `--color-border-subtle`    | Hairlines and subtle dividers.           |

## Dark Mode Tokens

Dark mode is supported via:

```text
[data-theme='dark']
```

Dark mode uses:

- Espresso-black surfaces.
- Warm ivory text.
- Pale copper accessible accents.
- Muted bronze-brown borders.

## Typography Tokens

Implemented in:

```text
packages/ui/src/tokens/typography.ts
```

The current scaffold uses system font fallbacks until final font loading is implemented.

Typography principles:

- Display headings are editorial and spacious.
- Eyebrows use uppercase tracking.
- Body copy uses generous line height.
- CTA labels use restrained uppercase tracking.

## Motion Tokens

Implemented in:

```text
packages/ui/src/tokens/motion.ts
apps/web/styles/motion.css
apps/admin/styles/motion.css
```

Key easing functions:

- `luxury-enter`
- `luxury-exit`
- `luxury-shift`
- `luxury-precise`
- `luxury-slow-reveal`

## Reduced Motion

Global reduced-motion handling is implemented with:

```css
@media (prefers-reduced-motion: reduce);
```

Animations and transitions are minimized for guests who request reduced motion.

## Component Rule

Components should use semantic classes such as:

- `bg-surface`
- `text-text-primary`
- `text-accent-readable`
- `border-border-subtle`

Components must not hardcode arbitrary hex colors.
