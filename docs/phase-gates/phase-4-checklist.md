# Phase 4 Gate Checklist — CMS Architecture

## Status

Phase 4 CMS architecture created. Pending verification and approval.

## Object Schemas

- [x] SEO fields schema created.
- [x] Captioned image schema created.
- [x] Hero media schema created.
- [x] Visual identity schema created.
- [x] CTA block schema created.
- [x] Amenity category schema created.
- [x] Display-only rate schema created.
- [x] Property location schema created.
- [x] Navigation item schema created.
- [x] Editorial story block schema created.

## Document Schemas

- [x] Brand settings schema expanded.
- [x] Property schema expanded.
- [x] Room/suite schema expanded.
- [x] Dining venue schema created.
- [x] Experience schema created.
- [x] Wellness offering schema created.
- [x] Event space schema created.
- [x] Gallery collection schema created.
- [x] Story schema created.
- [x] Legal page schema created.

## CMS Boundary Rules

- [x] Guest PII excluded from CMS model.
- [x] Inquiry records excluded from CMS model.
- [x] Booking mode locked to `manualInquiry` for Phase 1.
- [x] Global IBE mode locked to `disabled` for Phase 1.
- [x] Future IBE/PMS placeholder fields present but inactive.
- [x] Static rate disclaimer field included.
- [x] Image alt text required in main media objects.

## Desk Structure

- [x] Custom desk structure created.
- [x] Brand settings singleton exposed.
- [x] Property and offering document lists exposed.
- [x] Stories and legal pages exposed.

## Documentation

- [x] CMS content model documented.
- [x] Desk structure documented.
- [x] Revalidation map documented.
- [x] Editorial validation rules documented.

## Verification Required

- [ ] Install dependencies.
- [ ] Run Sanity schema type-check.
- [ ] Run `pnpm --filter @bestone/studio type-check`.
- [ ] Run `pnpm --filter @bestone/studio build`.
- [ ] Confirm content team accepts schema structure.
- [ ] Confirm legal/content owners accept legal page workflow.
- [ ] Confirm media/alt text requirements are acceptable.
- [ ] Confirm Phase 1 IBE locks are acceptable.

## Gate Decision

Phase 4 status:

```text
Approved by user instruction: proceed.
```

Once approved, proceed to:

> Phase 5 — Design System Foundation
