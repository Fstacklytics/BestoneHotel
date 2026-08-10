# Phase 11 Issue Register — Bestone Hotel

## Purpose

This register captures issues discovered during the design and UX review gate.

## Current Register

| ID      | Severity | Area       | Issue                                                                                              | Status | Owner               |
| ------- | -------- | ---------- | -------------------------------------------------------------------------------------------------- | ------ | ------------------- |
| P11-001 | Medium   | Visual     | Placeholder gradient image blocks remain until Sanity/Cloudinary imagery is wired into components. | Open   | Frontend / Content  |
| P11-002 | Medium   | Typography | Final production fonts via `next/font` are not yet configured.                                     | Open   | Frontend / Brand    |
| P11-003 | Medium   | Inquiry    | Turnstile client widget rendering is not yet implemented; server contract exists.                  | Open   | Frontend / Security |
| P11-004 | Medium   | Admin      | Real Supabase Auth and MFA are not yet wired into admin route protection.                          | Open   | Backend / Security  |
| P11-005 | Low      | UX         | Mobile menu overlay is not yet implemented; mobile header routes directly to Reserve.              | Open   | Frontend            |
| P11-006 | Low      | Gallery    | Full lightbox is not yet implemented.                                                              | Open   | Frontend            |

## Severity Definitions

| Severity | Meaning                                                                 |
| -------- | ----------------------------------------------------------------------- |
| Critical | Blocks all further work. Security, data loss, or major scope violation. |
| High     | Must be resolved before staging review.                                 |
| Medium   | Must be planned before production launch.                               |
| Low      | Can be resolved in later polish phase if accepted.                      |

## Current Gate Recommendation

```text
Conditional Pass
```

Reason:

The implementation is structurally aligned with the roadmap and no-IBE boundary, but visual/media polish, production auth, Turnstile client rendering, and final browser accessibility testing remain open.
