# Accessibility Test Plan — Bestone Hotel Phase 12

## Scope

Accessibility must be tested across public and admin flows.

## Public Flows

- [ ] Homepage to collection.
- [ ] Collection to property.
- [ ] Property to room catalog.
- [ ] Room catalog to room detail.
- [ ] Room detail to inquiry.
- [ ] Inquiry form keyboard completion.
- [ ] Gallery lightbox keyboard navigation.
- [ ] Mobile menu keyboard interaction.

## Admin Flows

- [ ] Login page.
- [ ] MFA page.
- [ ] Dashboard.
- [ ] Inquiry list table.
- [ ] Inquiry detail.
- [ ] Status workflow panel.
- [ ] Export page.

## Checks

- [ ] Every input has an associated label.
- [ ] Focus-visible is clear.
- [ ] Dialogs close via Escape.
- [ ] Gallery lightbox supports keyboard navigation.
- [ ] Mobile menu announces as dialog.
- [ ] Color contrast passes WCAG AA.
- [ ] Reduced motion preserves functionality.
- [ ] No content is accessible only through hover.

## Tooling Recommendation

- Axe DevTools.
- Lighthouse accessibility audit.
- Playwright + axe integration in future QA phase.
- Manual VoiceOver/NVDA smoke tests.
