# Bestone Motion Production Contract

## Purpose

Motion must feel tactile, editorial, and premium. It must not resemble generic SaaS, startup, or theme-template animation.

## Primary Motion Stack

Bestone uses:

```text
Native CSS transitions/animations + IntersectionObserver
```

Framer Motion or another animation framework should only be introduced if mockup complexity exceeds native implementation.

## Implemented Foundation

Created:

```text
packages/ui/src/motion/reveal.tsx
```

Updated:

```text
apps/web/styles/motion.css
apps/admin/styles/motion.css
```

The `Reveal` component uses IntersectionObserver and respects `prefers-reduced-motion`.

## Motion Tokens

| Token     |  Duration | Easing                              | Use                             |
| --------- | --------: | ----------------------------------- | ------------------------------- |
| Precise   | 180–220ms | `cubic-bezier(0.33, 1, 0.68, 1)`    | Form focus, small state changes |
| Calm      | 280–340ms | `cubic-bezier(0.22, 0.61, 0.36, 1)` | Buttons, nav hover              |
| Editorial | 480–580ms | `cubic-bezier(0.16, 1, 0.3, 1)`     | Menus, card treatments          |
| Cinematic | 700–900ms | `cubic-bezier(0.19, 1, 0.22, 1)`    | Hero and section reveal         |
| Exit      | 220–320ms | `cubic-bezier(0.7, 0, 0.84, 0)`     | Overlay close                   |

## Required Interactions

### Navigation

- Fine copper underline on hover/focus.
- No heavy pill hover by default.
- Mobile menu should open as editorial full-screen panel.

### Cards

- Property card image scale should remain subtle.
- Room card motion should use crop/opacity, not bounce.
- Metadata remains readable.

### Forms

- Step transitions should fade/shift subtly.
- Errors appear calmly.
- Confirmation reference should reveal with restrained motion.

### Gallery

- Lightbox open uses fade/minimal scale.
- Keyboard navigation required.
- Reduced-motion opens instantly.

### Admin

- Minimal motion.
- Table hover only.
- Operational clarity over decorative animation.

## Performance Rules

- Animate only `opacity` and `transform` where practical.
- Avoid layout-affecting animation.
- Avoid continuous scroll listeners.
- Use IntersectionObserver once per reveal group.
- Respect `prefers-reduced-motion`.
- Do not block LCP with animation.
