# Tactical Execution Plan — Typography & Motion Alignment

## Purpose

This tactical plan incorporates the required typography and motion alignment into the remaining implementation work. It is binding for future feature, polish, and hardening phases.

## Workstream A — Typography Productionization

### Objective

Replace scaffold typography with approved Bestone brand typography and enforce semantic type roles across the app.

### Tasks

1. Confirm approved licensed font files.
2. Place `.woff2` files in:

```text
apps/web/assets/fonts
apps/admin/assets/fonts
```

3. Implement:

```text
apps/web/app/fonts.ts
apps/admin/app/fonts.ts
```

4. Load fonts with `next/font/local`.
5. Bind fonts to:

```text
--font-display
--font-body
--font-accent
```

6. Apply font variables in root layouts.
7. Migrate major headings to semantic Tailwind tokens:

```text
text-editorial-hero
text-editorial-title
text-editorial-section
text-body-editorial
text-caption-luxury
text-eyebrow
text-cta
```

8. Review line-height, tracking, and weight against mockups.
9. Test Safari/iOS rendering.
10. Validate CLS.

### Acceptance Criteria

- Production pages do not intentionally rely on fallback fonts.
- Critical typography matches approved mockups.
- Only approved font weights load.
- Typography utilities are semantic and reusable.
- CLS remains within target.

## Workstream B — Motion & Interaction Productionization

### Objective

Implement the tactile motion language from the UI/UX reference without hurting performance.

### Tasks

1. Use CSS motion tokens as the default animation system.
2. Use `Reveal` component for scroll reveal.
3. Add navigation underline motion.
4. Refine property card hover overlays.
5. Refine room card hover treatment.
6. Add form step transition polish.
7. Add confirmation reveal motion.
8. Add mobile menu animation.
9. Add gallery lightbox animation.
10. Add reduced-motion variants for every animated component.
11. Avoid introducing Framer Motion unless native CSS/IntersectionObserver is insufficient.

### Acceptance Criteria

- Animations use approved motion tokens.
- Reduced motion works.
- No bounce/spring template effects.
- Animations do not create layout shift.
- Motion uses transform/opacity where practical.
- Interface feels editorial, tactile, and restrained.

## Workstream C — Review Integration

### Tasks

1. Add typography review to design QA.
2. Add motion review to design QA.
3. Add browser checks for all key public/admin routes.
4. Update issue register with typography/motion findings.
5. Block production if fallback typography or generic motion remains on core routes.

## Current Implementation Notes

Already implemented:

- Semantic Tailwind typography tokens.
- Motion token foundation.
- Reduced-motion CSS.
- `Reveal` component using IntersectionObserver.
- Navigation underline utility.
- Font asset directories and font governance readmes.

Still pending:

- Actual licensed font files.
- `next/font/local` binding after files are provided.
- Full route/component migration to semantic typography classes.
- Mobile menu choreography.
- Gallery lightbox choreography.
- Final browser motion QA.
