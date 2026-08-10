# Security Header Strategy — Bestone Hotel

## Purpose

This document defines the baseline HTTP security headers for the public and admin apps.

## Implemented Locations

- `apps/web/next.config.mjs`
- `apps/admin/next.config.mjs`
- `packages/security/src/headers.ts`

## Baseline Headers

| Header                                             | Purpose                                     |
| -------------------------------------------------- | ------------------------------------------- |
| `X-Content-Type-Options: nosniff`                  | Prevent MIME sniffing.                      |
| `X-Frame-Options: DENY`                            | Prevent clickjacking.                       |
| `Referrer-Policy: strict-origin-when-cross-origin` | Reduce referrer leakage.                    |
| `Strict-Transport-Security`                        | Enforce HTTPS in production.                |
| `Permissions-Policy`                               | Disable unused browser capabilities.        |
| `Content-Security-Policy`                          | Restrict executable and loadable resources. |

## Admin-Specific Headers

Admin routes additionally use:

- `X-Robots-Tag: noindex, nofollow, noarchive`
- `Cache-Control: no-store, max-age=0`

## CSP Notes

The initial CSP allows required services:

- Cloudflare Turnstile.
- Cloudinary media.
- Sanity images/API.
- Supabase API.
- Resend API server access where applicable.

The initial scaffold uses `unsafe-inline` because modern Next.js may require inline runtime scripts unless a nonce-based CSP is implemented. A stricter nonce-based CSP remains a hardening task before final launch.

## Production Hardening Target

Before production launch:

- Replace broad inline allowances where feasible with nonce-based script handling.
- Verify with browser console and securityheaders.com.
- Confirm Cloudflare Turnstile works under CSP.
- Confirm Sanity preview does not require broad allowances on public production routes.

## Principle Coverage

- Defense in Depth.
- Attack Surface Reduction.
- Secure by Default.
- Least Common Mechanism.
