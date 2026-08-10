# Access Control Matrix — Bestone Hotel Phase 1

## Purpose

This document defines who can read, create, update, delete, export, or administer each major data category. It supports least privilege, fail-safe defaults, complete mediation, and accountability.

## Role Definitions

| Role               | Description                                                                  |
| ------------------ | ---------------------------------------------------------------------------- |
| Anonymous Guest    | Public visitor with no account.                                              |
| Reservations Agent | Staff member responsible for inquiries for assigned properties.              |
| Property Manager   | Manager with oversight over assigned property inquiries and staff workflows. |
| Content Editor     | Staff member allowed to manage CMS content, not guest PII.                   |
| Super Admin        | Platform administrator with all operational privileges.                      |
| CMS Editor         | Sanity user who edits content. May overlap with Content Editor.              |
| System             | Automated platform process.                                                  |

## Public CMS Content

| Resource                                     | Anonymous Guest | Reservations Agent | Property Manager | Content Editor / CMS Editor    | Super Admin | System                        |
| -------------------------------------------- | --------------- | ------------------ | ---------------- | ------------------------------ | ----------- | ----------------------------- |
| Published brand settings                     | Read            | Read               | Read             | Read/Write in CMS              | Read/Write  | Read                          |
| Published properties                         | Read            | Read               | Read             | Read/Write in CMS              | Read/Write  | Read                          |
| Published rooms/suites                       | Read            | Read               | Read             | Read/Write in CMS              | Read/Write  | Read                          |
| Published dining/experiences/wellness/events | Read            | Read               | Read             | Read/Write in CMS              | Read/Write  | Read                          |
| Published stories                            | Read            | Read               | Read             | Read/Write in CMS              | Read/Write  | Read                          |
| Draft CMS content                            | None            | None               | None             | Read/Write if CMS role permits | Read/Write  | Preview only where configured |

## Inquiry Data

| Resource            | Anonymous Guest        | Reservations Agent                    | Property Manager                     | Content Editor                 | Super Admin           | System                                        |
| ------------------- | ---------------------- | ------------------------------------- | ------------------------------------ | ------------------------------ | --------------------- | --------------------------------------------- |
| Create inquiry      | Create via public form | None                                  | None                                 | None                           | None                  | Create from validated API                     |
| Inquiry list        | None                   | Read assigned properties              | Read assigned properties             | None or limited aggregate only | Read all              | Read for automation                           |
| Inquiry detail      | None                   | Read assigned properties              | Read assigned properties             | None                           | Read all              | Read required fields                          |
| Guest PII           | None                   | Read assigned properties if required  | Read assigned properties if required | None                           | Read all              | Encrypt/decrypt only for permitted operations |
| Inquiry status      | None                   | Update allowed transitions            | Update allowed transitions           | None                           | Update all            | Update system statuses                        |
| Internal notes      | None                   | Create/read assigned properties       | Create/read assigned properties      | None                           | Create/read all       | None                                          |
| Assignment          | None                   | Read own assignments                  | Assign within property               | None                           | Assign all            | Auto-assign if configured                     |
| CSV export non-PII  | None                   | Export assigned properties if enabled | Export assigned properties           | None                           | Export all            | Generate on request                           |
| CSV export with PII | None                   | None                                  | None by default                      | None                           | Export all with audit | Generate on request                           |

## Admin User and Role Data

| Resource                   | Anonymous Guest | Reservations Agent | Property Manager                        | Content Editor | Super Admin | System           |
| -------------------------- | --------------- | ------------------ | --------------------------------------- | -------------- | ----------- | ---------------- |
| Own admin profile          | None            | Read               | Read                                    | Read           | Read        | Read             |
| Other admin profiles       | None            | None               | Read assigned property staff if enabled | None           | Read/Write  | Sync/auth events |
| Role assignment            | None            | None               | None                                    | None           | Write       | None             |
| Property access assignment | None            | None               | None                                    | None           | Write       | None             |
| Deactivate admin user      | None            | None               | None                                    | None           | Write       | None             |

## Security and Audit Data

| Resource          | Anonymous Guest | Reservations Agent             | Property Manager                 | Content Editor | Super Admin | System          |
| ----------------- | --------------- | ------------------------------ | -------------------------------- | -------------- | ----------- | --------------- |
| Audit logs        | None            | Limited own actions if exposed | Property-related logs if exposed | None           | Read all    | Write           |
| PII view logs     | None            | None                           | None                             | None           | Read all    | Write           |
| Spam signals      | None            | None                           | Aggregate only if exposed        | None           | Read all    | Write           |
| Form intents      | None            | None                           | None                             | None           | Debug only  | Create/validate |
| Rate-limit events | None            | None                           | None                             | None           | Read all    | Write           |

## Media

| Resource                 | Anonymous Guest | Admin Roles              | CMS Editor                              | System            |
| ------------------------ | --------------- | ------------------------ | --------------------------------------- | ----------------- |
| Public Cloudinary assets | Read            | Read                     | Upload/manage through CMS/media process | Transform/deliver |
| Private files            | None in Phase 1 | Restricted if introduced | Restricted if introduced                | Restricted        |

## Authorization Rules

1. Deny all access by default.
2. Authenticate before authorizing admin operations.
3. MFA is required for admin access.
4. Property-scoped users can access only assigned property data.
5. Super Admin privileges are still audited.
6. Client-side role checks are not security boundaries.
7. Every admin mutation must re-check authorization server-side.
8. PII access must be minimized and logged.
9. CSV export with PII requires Super Admin role.
10. CMS permissions do not grant operational inquiry permissions.

## High-Risk Operations Requiring Audit

- PII detail view.
- PII export.
- Status change.
- Internal note creation.
- Assignment change.
- Admin user role change.
- Admin user deactivation.
- Failed authorization attempt.
- Sanity webhook rejection.
- Security configuration change.
