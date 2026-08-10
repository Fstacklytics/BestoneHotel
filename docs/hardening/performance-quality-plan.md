# Performance & Quality Plan — Bestone Hotel Phase 12

## Current Build Status

Both apps build successfully.

| App   | Build Status |
| ----- | ------------ |
| Web   | Passed       |
| Admin | Passed       |

## Current Bundle Observations

Current web route first-load JS is approximately within early MVP expectations. Public routes are still lightweight, with heavier client JS concentrated around inquiry and gallery client components.

## Performance Tasks Before Staging

- [ ] Replace placeholder gradient media blocks with optimized image components.
- [ ] Use Cloudinary presets for hero/card/gallery images.
- [ ] Add `next/image` where real media assets are used.
- [ ] Ensure hero image is priority-loaded only when it is the LCP element.
- [ ] Ensure video hero remains enhancement-only.
- [ ] Protect `/dev/design-system` from production indexing/access.
- [ ] Run Lighthouse against key routes.
- [ ] Confirm no route loads unnecessary client components.

## Core Web Vitals Targets

| Metric                 |                                Target |
| ---------------------- | ------------------------------------: |
| LCP                    | < 1.8s target after media integration |
| CLS                    |                                < 0.05 |
| INP                    |                        < 100ms target |
| Lighthouse Performance |              95+ target public routes |

## Quality Tasks

- [ ] Run web build.
- [ ] Run admin build.
- [ ] Run route smoke tests.
- [ ] Run accessibility checks.
- [ ] Run no-IBE static audit.
- [ ] Review mobile layouts.
- [ ] Review admin table overflow behavior.
