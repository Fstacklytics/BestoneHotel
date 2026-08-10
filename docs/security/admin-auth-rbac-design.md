# Admin Authentication and RBAC Design — Bestone Hotel

## Purpose

This document defines the Phase 2 foundation for admin authentication, MFA, role-based authorization, and property-scoped access.

## Authentication Provider

Selected provider:

```text
Supabase Auth
```

Required controls:

- Email/password authentication.
- MFA required for all admin users.
- Secure session cookies.
- Session expiration policy.
- Admin profile must exist and be active in Bestone operational database.

## Authorization Source of Truth

Supabase Auth proves identity. It does not fully authorize operational actions.

The Bestone operational database owns:

- Admin profile.
- Role.
- Active/deactivated status.
- Property assignments.
- Permission model.

## Required Authorization Checks

Every admin request must verify:

1. Valid Supabase session.
2. MFA satisfied.
3. Admin profile exists.
4. Admin profile is active.
5. Role permits the requested action.
6. Property access permits the requested resource.
7. Workflow transition is allowed, if applicable.

## Roles

| Role                 | Scope                                                                             |
| -------------------- | --------------------------------------------------------------------------------- |
| `super_admin`        | Full platform access. All sensitive actions still audited.                        |
| `property_manager`   | Assigned properties only. Can manage property inquiries and operational workflow. |
| `reservations_agent` | Assigned properties only. Can process inquiries.                                  |
| `content_editor`     | CMS content role only. No inquiry PII access by default.                          |

## Server-Side Authorization Helpers

Initial package boundary:

```text
packages/security/src/policies.ts
```

Implemented helpers:

- `canPerformAdminAction(profile, action)`
- `hasPropertyAccess(profile, propertyId)`

These are not a substitute for full request authentication; they are the policy layer used after identity resolution.

## Admin Route Security

Admin app must enforce:

- `X-Robots-Tag: noindex, nofollow, noarchive`
- `Cache-Control: no-store, max-age=0`
- MFA before protected routes.
- Server-side redirects or 401/403 handling.
- No sensitive admin data in static generation.

## Audited Events

Required:

- Login success.
- Login failure.
- MFA success.
- MFA failure.
- Unauthorized access attempt.
- PII view.
- Export.
- Status update.
- Internal note creation.
- Role/access modification.

## Fail-Safe Defaults

- Unknown role: deny.
- Missing profile: deny.
- Inactive profile: deny.
- Missing property assignment: deny.
- Unknown action: deny.
- Expired session: deny.
