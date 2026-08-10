# Bestone Hotel Platform Documentation

This documentation directory is the source of truth for architectural decisions, security controls, data modeling, execution gates, and implementation runbooks.

## Current Phase

Phase 12 — Pre-Launch Security & Quality Hardening.

## Key Documents

### Execution

- `execution/phase-0-start-here.md`
- `execution/phase-1-scaffold-summary.md`
- `execution/phase-2-security-foundation-summary.md`
- `execution/phase-3-database-schema-summary.md`
- `execution/phase-4-cms-architecture-summary.md`
- `execution/phase-5-design-system-summary.md`
- `execution/phase-6-mock-service-layer-summary.md`
- `execution/phase-7-public-feature-build-summary.md`
- `execution/phase-8-secure-inquiry-summary.md`
- `execution/phase-9-admin-dashboard-summary.md`
- `execution/phase-10-backend-cms-integration-summary.md`
- `execution/phase-11-design-ux-review-summary.md`
- `execution/tactical-execution-plan.md`
- `execution/phase-12-prelaunch-hardening-summary.md`

### Architecture Decision Records

- `adr/0001-stack-selection.md`
- `adr/0002-phase-1-no-ibe-boundary.md`
- `adr/0003-security-model.md`

### Data Model

- `data-model/domain-entities.md`
- `data-model/access-matrix.md`
- `data-model/query-access-patterns.md`
- `data-model/initial-operational-erd.dbml`
- `data-model/prisma-schema-implementation.md`

### Stack

- `stack/implemented-technology-stack.md`

### Deployment

- `deployment/service-connection-and-deployment-runbook.md`

### Hardening

- `hardening/security-hardening-checklist.md`
- `hardening/api-security-test-plan.md`
- `hardening/performance-quality-plan.md`
- `hardening/accessibility-test-plan.md`
- `hardening/production-readiness-register.md`
- `hardening/rollback-readiness.md`
- `hardening/environment-secrets-verification.md`

### Review

- `review/design-ux-review-gate.md`
- `review/visual-consistency-audit.md`
- `review/responsive-accessibility-audit.md`
- `review/no-ibe-language-audit.md`
- `review/issue-register.md`
- `review/runtime-page-review.md`

### Integration

- `integration/backend-cms-swap.md`
- `integration/sanity-query-layer.md`
- `integration/revalidation-webhook.md`
- `integration/cloudinary-media-pipeline.md`

### Admin

- `admin/admin-dashboard-implementation.md`
- `admin/admin-security-boundaries.md`

### Inquiry

- `inquiry/secure-inquiry-api.md`
- `inquiry/inquiry-form-ux.md`

### Public Features

- `public-features/phase-7-route-implementation.md`

### Services

- `services/service-layer-contract.md`
- `services/mock-data-quality.md`
- `services/state-management-boundaries.md`

### Design System

- `design-system/tokens.md`
- `design-system/component-inventory.md`
- `design-system/luxury-ux-rules.md`
- `design-system/accessibility-baseline.md`
- `design-system/typography-production-contract.md`
- `design-system/motion-production-contract.md`

### CMS

- `cms/sanity-content-model.md`
- `cms/sanity-desk-structure.md`
- `cms/sanity-revalidation-map.md`
- `cms/editorial-validation-rules.md`

### Security

- `security/security-principles-applied.md`
- `security/environment-variable-catalog.md`
- `security/admin-auth-rbac-design.md`
- `security/inquiry-security-pipeline.md`
- `security/pii-encryption-design.md`
- `security/security-header-strategy.md`

### Phase Gates

- `phase-gates/phase-0-checklist.md`
- `phase-gates/phase-1-checklist.md`
- `phase-gates/phase-2-checklist.md`
- `phase-gates/phase-3-checklist.md`
- `phase-gates/phase-4-checklist.md`
- `phase-gates/phase-5-checklist.md`
- `phase-gates/phase-6-checklist.md`
- `phase-gates/phase-7-checklist.md`
- `phase-gates/phase-8-checklist.md`
- `phase-gates/phase-9-checklist.md`
- `phase-gates/phase-10-checklist.md`
- `phase-gates/phase-11-checklist.md`
- `phase-gates/typography-motion-alignment-checklist.md`
- `phase-gates/phase-12-checklist.md`

## Execution Rule

Each phase must be completed and gated before proceeding to the next. This protects the platform from avoidable rewrites, security regression, and generic implementation drift.
