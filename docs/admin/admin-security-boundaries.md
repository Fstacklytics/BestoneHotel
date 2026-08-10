# Admin Security Boundaries — Bestone Hotel

## Purpose

This document defines the admin security posture represented by the Phase 9 dashboard scaffold.

## Current Scaffold Controls

Implemented:

- Admin app uses noindex/noarchive headers.
- Admin app uses no-store headers.
- Admin pages are dynamic.
- Inquiry list minimizes PII.
- Inquiry detail uses masked PII.
- Status workflow is scaffold-only.
- Export page documents PII export restrictions.

## Required Production Controls

Before production launch, admin must enforce:

1. Supabase Auth session.
2. MFA satisfied.
3. Active admin profile.
4. Server-side role authorization.
5. Property-scoped access checks.
6. Audit logging for inquiry views.
7. Audit logging for PII views.
8. Audit logging for status updates.
9. Audit logging for exports.
10. Super Admin-only PII export.

## PII Display Rule

The dashboard must continue to minimize PII by default:

- Inquiry list: masked or summarized guest display only.
- Inquiry detail: decrypted PII only after authorization and audit.
- Exports: PII export requires Super Admin.

## Operational Rule

Admin screens are for inquiry management, not booking engine management. No admin page may imply a booking has been confirmed by the platform in Phase 1.
