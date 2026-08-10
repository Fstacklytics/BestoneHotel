# ADR 0001 — Locked Stack Selection

## Status

Proposed for Phase 0 approval.

## Context

Bestone Hotel requires a premium multi-property luxury hospitality digital platform for Phase 1. The release focuses on editorial storytelling, property-scoped context, CMS-managed content, secure inquiry capture, and internal inquiry operations. The platform must remain economically efficient during validation while preserving a clean enterprise upgrade path.

Phase 1 must not integrate with an Internet Booking Engine, PMS, GDS, payment processor, or live booking API.

## Decision

The Phase 1 stack is locked as follows:

| Layer            | Selected Technology                             | Rationale                                                                                           |
| ---------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Monorepo         | Turborepo + pnpm workspaces                     | Clean separation of apps and packages; efficient builds; scalable repository structure.             |
| Public app       | Next.js 14 App Router                           | Strong SSG/ISR, React Server Components, SEO, route-level caching, Vercel-native deployment.        |
| Admin app        | Next.js 14 App Router                           | Shared engineering model with separate deployment/runtime boundary.                                 |
| CMS studio       | Sanity Studio                                   | Structured editorial content, preview capability, Portable Text, schema-driven property microsites. |
| Language         | TypeScript strict mode                          | Type safety across domain, validation, API contracts, and future IBE mapping.                       |
| Styling          | Tailwind CSS + CSS Custom Properties            | Utility discipline plus server-rendered property theming without hydration flash.                   |
| UI primitives    | Radix UI                                        | Accessible primitives without forcing template aesthetics.                                          |
| Forms            | React Hook Form + Zod                           | High-performance forms with shared client/server schema validation.                                 |
| Database         | Supabase PostgreSQL                             | Economical Postgres, auth compatibility, connection pooling, straightforward migration path.        |
| ORM              | Prisma                                          | Type-safe access, migration control, generated types, high developer velocity.                      |
| Auth             | Supabase Auth + MFA + app-level RBAC            | Economical authentication/MFA with application-owned authorization.                                 |
| Media            | Cloudinary                                      | Responsive image/video optimization, AVIF/WebP, transformations, CDN delivery.                      |
| Email            | Resend + React Email                            | Cost-efficient transactional email and branded email templates.                                     |
| Anti-spam        | Cloudflare Turnstile + custom server heuristics | Zero-friction bot protection aligned with luxury UX.                                                |
| Rate limiting    | Upstash Redis                                   | Serverless sliding-window rate limiting with minimal operational overhead.                          |
| Hosting          | Vercel                                          | Native Next.js deployment, ISR, edge CDN, atomic rollbacks, previews.                               |
| DNS/WAF          | Cloudflare                                      | WAF, Turnstile, DNS, HTTP/3, cache controls, DDoS mitigation.                                       |
| Error monitoring | Sentry                                          | Frontend and server error observability.                                                            |

## Economic Rationale

This stack minimizes fixed cost during validation:

- Vercel handles hosting, previews, CDN, and deployments without custom DevOps.
- Supabase provides managed PostgreSQL and auth primitives without self-hosting.
- Sanity and Cloudinary free/low-cost tiers support early editorial validation.
- Resend and Upstash scale usage-based from very low initial cost.
- Cloudflare provides WAF/DNS/Turnstile primitives economically.

## Enterprise Upgrade Path

The architecture remains portable:

- Supabase PostgreSQL can migrate to Neon, RDS, Aurora, or dedicated Postgres without changing Prisma domain logic.
- Vercel can remain primary or be replaced with containerized Next.js hosting later.
- Resend can be swapped behind `packages/email` provider interface.
- Cloudinary can remain or be replaced behind `mediaService` and CMS media references.
- Future IBE integration will be additive via future adapters, not embedded in page components.

## Consequences

### Positive

- Fast MVP delivery.
- Strong performance and SEO.
- Low DevOps burden.
- Economical validation cost.
- Strong type boundaries.
- Future IBE readiness without Phase 1 complexity.

### Tradeoffs

- Requires discipline to keep service boundaries clean.
- Requires careful separation of CMS content from operational inquiry data.
- Requires strict control of server-only imports to avoid secret leakage.
- Requires careful Sanity query governance to avoid content model sprawl.

## Non-Negotiable Implementation Rules

1. Components must not call Prisma, Supabase, Sanity, Cloudinary, Resend, or Upstash directly.
2. All external access goes through service/repository layers.
3. Client components must not import server-only packages.
4. Public app and admin app must remain deployable independently.
5. Future IBE fields remain nullable and inactive in Phase 1.
