# Phase 0 Gate Checklist — Bestone Hotel

## Purpose

This checklist must be approved before Phase 1 scaffolding begins. Phase 0 is complete only when the project has a shared understanding of domain boundaries, access control, security posture, and technical decisions.

## 1. Product Boundary

- [ ] Phase 1 no-IBE boundary approved.
- [ ] No live availability in Phase 1.
- [ ] No live pricing in Phase 1.
- [ ] No payments in Phase 1.
- [ ] No booking confirmation in Phase 1.
- [ ] “Reserve” copy approved as manual inquiry language.
- [ ] Static display rate disclaimer approved.
- [ ] Future IBE placeholder strategy approved.

## 2. Domain Model

- [ ] Public CMS entities approved.
- [ ] Operational inquiry entities approved.
- [ ] Security/audit entities approved.
- [ ] Future IBE placeholder entities approved.
- [ ] Inquiry status model approved.
- [ ] Property status model approved.
- [ ] Routing rule model approved.

## 3. Roles and Access

- [ ] Anonymous guest permissions approved.
- [ ] Reservations agent permissions approved.
- [ ] Property manager permissions approved.
- [ ] Content editor permissions approved.
- [ ] Super admin permissions approved.
- [ ] CMS editor boundary approved.
- [ ] Property-scoped access rules approved.
- [ ] PII export rules approved.

## 4. Data Architecture

- [ ] PostgreSQL operational ownership approved.
- [ ] Sanity content ownership approved.
- [ ] Cloudinary media ownership approved.
- [ ] Guest PII exclusion from Sanity approved.
- [ ] Initial ERD reviewed.
- [ ] Primary indexes reviewed.
- [ ] Duplicate detection key approved.
- [ ] Data retention period confirmed.

## 5. Security Architecture

- [ ] Security model ADR approved.
- [ ] Admin MFA requirement approved.
- [ ] Server-side RBAC requirement approved.
- [ ] PII encryption fields confirmed.
- [ ] HMAC blind-index fields confirmed.
- [ ] Audit event taxonomy approved.
- [ ] Inquiry anti-spam pipeline approved.
- [ ] CSRF and signed form intent approved.
- [ ] Cloudflare Turnstile approved.
- [ ] Rate-limit policy approved.

## 6. Query Access Patterns

- [ ] Homepage access pattern approved.
- [ ] Collection access pattern approved.
- [ ] Property page access pattern approved.
- [ ] Room catalog/detail access patterns approved.
- [ ] Inquiry form access pattern approved.
- [ ] Inquiry API write pattern approved.
- [ ] Admin list/detail access patterns approved.
- [ ] CSV export access pattern approved.
- [ ] CMS webhook revalidation pattern approved.

## 7. Technical Stack

- [ ] Turborepo + pnpm approved.
- [ ] Next.js 14 App Router approved.
- [ ] TypeScript strict mode approved.
- [ ] Tailwind + CSS custom properties approved.
- [ ] Radix primitives approved.
- [ ] Prisma approved.
- [ ] Supabase PostgreSQL approved.
- [ ] Supabase Auth approved.
- [ ] Sanity approved.
- [ ] Cloudinary approved.
- [ ] Resend approved.
- [ ] Upstash Redis approved.
- [ ] Cloudflare approved.
- [ ] Vercel approved.
- [ ] Sentry approved.

## 8. Phase 1 Readiness

- [ ] Repository structure approved.
- [ ] App separation approved: `apps/web`, `apps/admin`, `apps/studio`.
- [ ] Shared package boundaries approved.
- [ ] Import boundary rules approved.
- [ ] Environment variable strategy approved.
- [ ] CI quality gates approved.

## Gate Decision

Phase 0 status:

```text
Approved by user instruction: proceed.
```

Approval authority:

- Product owner.
- Technical architect.
- Security owner.
- Operations/reservations representative.
- Brand/content representative.

Once approved, proceed to:

> Phase 1 — Project Scaffold
