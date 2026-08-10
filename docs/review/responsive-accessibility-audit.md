# Responsive & Accessibility Audit — Bestone Hotel

## Purpose

This checklist defines the manual and automated accessibility/responsive review required after the current implementation can be run in browser.

## Breakpoints to Review

- [ ] 375px mobile.
- [ ] 768px tablet.
- [ ] 1024px small desktop.
- [ ] 1440px desktop.
- [ ] Large desktop/wide viewport.

## Public Routes to Review

- [ ] `/`
- [ ] `/collection`
- [ ] `/stories`
- [ ] `/stories/[storySlug]`
- [ ] `/reserve`
- [ ] `/hotels/[propertySlug]`
- [ ] `/hotels/[propertySlug]/rooms-and-suites`
- [ ] `/hotels/[propertySlug]/rooms-and-suites/[roomSlug]`
- [ ] `/hotels/[propertySlug]/dining`
- [ ] `/hotels/[propertySlug]/experiences`
- [ ] `/hotels/[propertySlug]/wellness`
- [ ] `/hotels/[propertySlug]/events-and-weddings`
- [ ] `/hotels/[propertySlug]/gallery`
- [ ] `/hotels/[propertySlug]/reserve`

## Admin Routes to Review

- [ ] `/login`
- [ ] `/mfa`
- [ ] `/dashboard`
- [ ] `/inquiries`
- [ ] `/inquiries/[inquiryId]`
- [ ] `/users`
- [ ] `/exports`
- [ ] `/audit`
- [ ] `/settings`

## Accessibility Checks

- [ ] Keyboard can reach all links and controls.
- [ ] Focus-visible ring is clear and not clipped.
- [ ] Form fields have labels.
- [ ] Error messages are human-readable.
- [ ] Color is not the only indicator of status.
- [ ] Reduced-motion preference is respected.
- [ ] Page landmarks are coherent.
- [ ] Admin table is readable with horizontal scrolling on small screens.

## Automated Checks Pending

Run once dependencies are installed:

```bash
pnpm --filter @bestone/web build
pnpm --filter @bestone/admin build
```

Future QA should add axe/Playwright checks.
