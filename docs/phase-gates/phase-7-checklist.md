# Phase 7 Gate Checklist — Public Feature Build

## Status

Phase 7 public feature build initiated. Pending verification and approval.

## Public Shell

- [x] Site header created.
- [x] Site footer created.
- [x] Public shell integrated into root layout.
- [x] Manual inquiry language appears in footer.

## Public Components

- [x] Property card created.
- [x] Property status badge created.
- [x] Room card created.
- [x] Story card created.
- [x] Reserve CTA created.
- [x] Inquiry form shell created.
- [x] CTA link component created.

## Pages

- [x] Homepage uses service layer.
- [x] Collection page uses service layer.
- [x] Hotels index uses collection implementation.
- [x] Stories index uses service layer.
- [x] Story detail uses service layer.
- [x] Property landing uses service layer.
- [x] Room catalog uses service layer.
- [x] Room detail uses service layer.
- [x] Dining uses service layer.
- [x] Experiences uses service layer.
- [x] Gallery uses service layer and empty state.
- [x] Wellness page scaffold implemented.
- [x] Events/weddings page scaffold implemented.
- [x] Brand reserve page scaffold implemented.
- [x] Property reserve page scaffold implemented.

## Rendering and Theming

- [x] Property layout injects CSS custom properties server-side.
- [x] Property pages use ISR where appropriate.
- [x] Inquiry pages use dynamic/no-store posture.
- [x] Loading states created.

## No-IBE Controls

- [x] Reserve CTAs route only to inquiry pages.
- [x] Static display rate disclaimer shown where relevant.
- [x] No availability route introduced.
- [x] No payment route introduced.
- [x] No booking engine script introduced.
- [x] No IBE service introduced.

## Verification Required

- [ ] Install dependencies.
- [ ] Run `pnpm --filter @bestone/web type-check`.
- [ ] Run `pnpm --filter @bestone/web build`.
- [ ] Review public pages visually.
- [ ] Verify service layer is used instead of direct mock imports in pages/components.
- [ ] Verify all CTAs use manual inquiry language.
- [ ] Verify responsive behavior at 375px, 768px, 1024px, and 1440px.

## Gate Decision

Phase 7 status:

```text
Approved by user instruction: proceed.
```

Once approved, proceed to:

> Phase 8 — Inquiry Form & Secure API
