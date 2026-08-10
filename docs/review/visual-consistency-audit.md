# Visual Consistency Audit — Bestone Hotel

## Purpose

This checklist verifies that the current UI follows the design system foundation and does not drift into generic software patterns.

## Token Compliance

- [ ] Components use semantic classes such as `bg-surface`, `text-text-primary`, `text-accent-readable`, and `border-border-subtle`.
- [ ] No hardcoded hex colors appear in UI component styling except intentional gradients/placeholders awaiting real imagery.
- [ ] Bronze/copper accent is used sparingly and not as body text where contrast may fail.
- [ ] Dark mode variables remain available through `[data-theme='dark']`.

## Typography

- [ ] Hero headings use editorial display scale.
- [ ] Section headings use consistent tracking and line-height.
- [ ] Eyebrows use uppercase tracking consistently.
- [ ] Body copy remains readable and does not exceed comfortable measure.
- [ ] Admin UI remains clear and operational rather than decorative.

## Layout

- [ ] Public pages use generous spacing.
- [ ] Property pages feel microsite-specific through server-injected identity variables.
- [ ] Cards do not feel like generic SaaS tiles.
- [ ] Inquiry CTAs are calm and editorial.
- [ ] Admin tables are usable and not overly ornamental.

## Motion

- [ ] Transitions use luxury easing tokens where practical.
- [ ] Reduced motion CSS is present.
- [ ] No distracting bounce/spring effects are used.

## Current Static Review Notes

- Development gradients are present as image placeholders and must be replaced by Cloudinary/Sanity imagery before final brand review.
- Final font loading via `next/font` remains pending.
- Gallery lightbox and mobile menu overlay remain future implementation tasks.
