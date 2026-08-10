# Phase 1 Gate Checklist — Project Scaffold

## Status

Phase 1 scaffold created. Pending review before Phase 2.

## Root Monorepo

- [x] Root `package.json` created.
- [x] `pnpm-workspace.yaml` created.
- [x] `turbo.json` created.
- [x] Root TypeScript base config created.
- [x] Root ESLint config created.
- [x] Root Prettier config created.
- [x] Root environment template created.
- [x] Root Git ignore file created.
- [x] Husky pre-commit hook created.
- [x] GitHub Actions CI skeleton created.

## App Structure

- [x] `apps/web` created.
- [x] `apps/admin` created.
- [x] `apps/studio` created.
- [x] Public app route shells created.
- [x] Admin app route shells created.
- [x] Sanity Studio scaffold created.

## Shared Packages

- [x] `packages/types` created.
- [x] `packages/database` created.
- [x] `packages/ui` created.
- [x] `packages/validation` created.
- [x] `packages/security` created.
- [x] `packages/email` created.
- [x] `packages/config` created.

## Boundary Rules

- [x] UI package does not import database package.
- [x] Public app does not include active database client code.
- [x] Admin app is separated from public app.
- [x] Sanity Studio is separated from inquiry operations.
- [x] Database Prisma implementation deferred to data architecture phase.
- [x] IBE implementation absent from scaffold.

## Route Shells

- [x] Homepage shell.
- [x] Collection shell.
- [x] Hotels index shell.
- [x] Property landing shell.
- [x] Property room catalog shell.
- [x] Room detail shell.
- [x] Dining shell.
- [x] Experiences shell.
- [x] Wellness shell.
- [x] Events/weddings shell.
- [x] Gallery shell.
- [x] Reserve shell.
- [x] Property reserve shell.
- [x] Stories index and detail shells.
- [x] Static and legal page shells.
- [x] Admin login/MFA/dashboard/inquiry shells.

## Verification Required

- [ ] Install dependencies with `pnpm install` in a development environment.
- [ ] Run `pnpm format:check`.
- [ ] Run `pnpm lint`.
- [ ] Run `pnpm type-check`.
- [ ] Run `pnpm build`.
- [ ] Confirm route shell map with stakeholders.
- [ ] Confirm environment variable naming with infrastructure owner.

## Gate Decision

Phase 1 status:

```text
Approved by user instruction: proceed.
```

Once approved, proceed to:

> Phase 2 — Security & Infrastructure Foundation
