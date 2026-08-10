# Bestone Hotel — Implemented Technology Stack

## Purpose

This document records the technology stack currently used in the Bestone Hotel Phase 1 MVP codebase. It reflects what has been implemented or scaffolded in the repository, not merely proposed.

---

# 1. Repository & Build System

## Monorepo

```text
Turborepo
```

Used for coordinating builds, type-checking, linting, and package orchestration across apps and shared packages.

## Package Manager

```text
pnpm 9.15.0
```

The root `package.json` declares:

```json
"packageManager": "pnpm@9.15.0"
```

## Workspace Layout

```text
apps/
  web/
  admin/
  studio/
packages/
  config/
  database/
  email/
  security/
  types/
  ui/
  validation/
```

## Root Scripts

```bash
pnpm dev
pnpm build
pnpm lint
pnpm type-check
pnpm test
pnpm format
pnpm format:check
pnpm secrets:generate
```

---

# 2. Language & Type Safety

## Language

```text
TypeScript
```

## TypeScript Configuration

Strict TypeScript is configured through:

```text
tsconfig.base.json
packages/config/typescript/base.json
packages/config/typescript/nextjs.json
```

Important strictness settings include:

```json
"strict": true,
"noImplicitAny": true,
"strictNullChecks": true,
"noUncheckedIndexedAccess": true,
"exactOptionalPropertyTypes": true
```

---

# 3. Public Web Application

## App

```text
apps/web
```

## Framework

```text
Next.js 14 App Router
```

## Runtime Model

Uses a mix of:

- Static generation
- ISR-style route configuration
- Dynamic API routes
- Dynamic inquiry routes
- Server components
- Client components only where interaction is required

## Public Routes

Implemented route categories:

- Homepage
- Collection / hotels index
- Property microsites
- Rooms and suites
- Room detail
- Dining
- Experiences
- Wellness
- Events/weddings
- Gallery
- Stories
- Reserve / inquiry
- Legal/static pages
- Design-system preview route

---

# 4. Admin Application

## App

```text
apps/admin
```

## Framework

```text
Next.js 14 App Router
```

## Admin Routes

Implemented scaffold routes:

- Login
- MFA
- Dashboard
- Inquiry list
- Inquiry detail
- Users
- Exports
- Audit
- Settings

## Admin Security Posture

Configured with:

- Dynamic/no-store route posture
- Noindex/noarchive headers
- Mock service layer for current UI
- Future Supabase Auth + MFA integration path

---

# 5. CMS Studio

## App

```text
apps/studio
```

## CMS

```text
Sanity Studio
```

## CMS Schemas Implemented

Document schemas:

- Brand Settings
- Property
- Room / Suite
- Dining Venue
- Experience
- Wellness Offering
- Event Space
- Gallery Collection
- Story
- Legal Page

Object schemas:

- SEO Fields
- Captioned Image
- Hero Media
- Visual Identity
- CTA Block
- Amenity Category
- Display Rate
- Property Location
- Navigation Item
- Story Block

## CMS Boundary

Sanity stores public editorial content only. It does not store guest PII or operational inquiry records.

---

# 6. Styling & Design System

## Styling

```text
Tailwind CSS
CSS Custom Properties
```

## Design System Package

```text
packages/ui
```

Implemented UI primitives include:

- Button
- Badge
- Card
- Field
- Input
- Textarea
- Checkbox
- Skeleton
- EmptyState
- ErrorState
- EditorialSection
- ImageFrame
- PageShell
- Reveal

## Token Strategy

Semantic tokens are defined in:

```text
packages/ui/src/tokens
apps/web/styles/tokens.css
apps/admin/styles/tokens.css
```

## Brand Accent

Primary luxury accent seed:

```text
#CD7F32
```

Mapped into accessible bronze/copper semantic tokens.

## Typography Strategy

Current scaffold includes semantic typography utilities:

- `text-editorial-hero`
- `text-editorial-title`
- `text-editorial-section`
- `text-body-editorial`
- `text-caption-luxury`
- `text-eyebrow`
- `text-cta`

Production font loading is prepared but awaits approved licensed font files.

Planned production font loading:

```text
next/font/local
```

---

# 7. Motion & Interaction

## Motion Strategy

Primary motion approach:

```text
Native CSS transitions/animations + IntersectionObserver
```

## Implemented Motion Foundation

- CSS motion tokens
- Reduced-motion handling
- Reveal component
- Navigation underline utility
- Mobile menu animation
- Gallery lightbox animation

## Heavy Animation Libraries

No Framer Motion or heavy animation framework is currently used.

---

# 8. Database & ORM

## Database

```text
PostgreSQL
```

Target managed provider:

```text
Supabase PostgreSQL
```

## ORM

```text
Prisma
```

## Database Package

```text
packages/database
```

## Prisma Schema

```text
packages/database/prisma/schema.prisma
```

Implemented models include:

- Property
- PropertyOperationalConfig
- AdminUserProfile
- PropertyAdminAccess
- ReservationInquiry
- InquiryStatusHistory
- InquiryInternalNote
- InquiryRecipientGroup
- InquiryRecipient
- InquiryRoutingRule
- InquiryRoutingEvaluation
- EmailNotification
- SpamSignal
- FormIntent
- AuditLog
- AdminSessionAudit

## Prisma Status

Validated successfully in the sandbox using a placeholder `DATABASE_URL`.

---

# 9. Validation

## Validation Library

```text
Zod
```

## Validation Package

```text
packages/validation
```

Implemented schemas:

- Inquiry submission schema
- Guest profile schema
- Stay details schema
- Admin inquiry status schema
- Internal note schema

---

# 10. Security Package

## Package

```text
packages/security
```

Implemented security primitives:

- AES-256-GCM PII encryption
- HMAC helpers
- CSRF token helpers
- Signed form intent helpers
- Request fingerprint hashing
- Admin RBAC policy helpers
- Security header references
- Rate-limit policy contracts
- Turnstile verification contracts

## PII Encryption

Algorithm:

```text
AES-256-GCM
```

## Blind Index / HMAC

Algorithm:

```text
HMAC-SHA256
```

Used for:

- Email duplicate detection
- Last-name lookup foundation
- IP/session/user-agent hashing
- Webhook validation

---

# 11. Inquiry System

## API Routes

```text
GET  /api/inquiries/form-intent
POST /api/inquiries
```

## Implemented Controls

- CSRF cookie and form token
- Signed form intent
- Dynamic honeypot
- Time-on-page threshold
- Zod validation
- HMAC duplicate detection
- PII encryption
- Audit log creation
- Email notification queue records
- Turnstile server verification path
- In-memory development rate limiter

## Production Rate Limiter Target

```text
Upstash Redis
```

Currently the implementation uses an in-memory development limiter that must be replaced before production.

---

# 12. Bot Protection

## Provider Target

```text
Cloudflare Turnstile
```

Implemented:

- Server verification helper
- Client widget foundation
- Production enforcement path

---

# 13. Email

## Email Provider Target

```text
Resend
```

## Package

```text
packages/email
```

Current implementation:

- Transactional email type boundaries
- Email notification database queue records

Pending:

- Actual Resend dispatch worker/provider implementation

---

# 14. Media Pipeline

## Media CDN Target

```text
Cloudinary
```

## Implemented Helper

```text
apps/web/lib/media/cloudinary.ts
```

Presets:

- Hero
- Card
- Gallery
- Thumbnail
- LQIP

Pending:

- Real Cloudinary asset upload
- Replacement of placeholder gradient blocks
- Full image component integration

---

# 15. CMS Integration

## CMS Client

```text
@sanity/client
```

Implemented CMS integration layer:

```text
apps/web/lib/cms
```

Includes:

- Sanity client boundary
- GROQ query layer
- Runtime response guards
- Mock fallback support

---

# 16. Hosting & Deployment Target

## Hosting Target

```text
Vercel
```

Planned projects:

- `bestone-web`
- `bestone-admin`
- `bestone-studio` optional

## DNS / WAF Target

```text
Cloudflare
```

Planned use:

- DNS
- WAF
- HTTP/3
- Brotli
- Turnstile
- Cache bypass for API/admin routes

---

# 17. Monitoring Target

## Error Monitoring Target

```text
Sentry
```

Pending:

- DSN configuration
- Source maps/release tracking
- Error boundary reporting

---

# 18. Testing / Verification Tooling

Currently implemented verification script:

```text
scripts/phase-12-verify.sh
```

It runs:

- Static no-placeholder/no-IBE audit
- Prisma validation
- Prisma generate
- UI type-check
- Web type-check
- Admin type-check
- Web production build
- Admin production build

Static audit script:

```text
scripts/phase-11-static-audit.mjs
```

---

# 19. Standalone UI Mock

A separate backend-free mock exists at:

```text
standalone-mock/index.html
```

It requires no server and can be opened directly in the browser for visual review.

---

# 20. Explicitly Not Used in Phase 1

The following are not implemented in the Phase 1 stack:

- IBE integration
- PMS integration
- GDS integration
- Payment processor
- Live availability API
- Live pricing API
- Booking confirmation engine
- Guest reservation accounts
- Framer Motion
- Heavy animation framework
- External booking widget

Phase 1 remains a luxury editorial platform with secure manual inquiry capture.
