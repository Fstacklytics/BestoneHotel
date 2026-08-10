# Bestone Hotel — Complete Implementation Roadmap

### Premium Multi-Property Digital Platform | Phase 1 (MVP) Through Scale

---

> **Executive Summary:** This roadmap defines the end-to-end delivery strategy for Bestone Hotel's premium digital platform — a brand-first, inquiry-driven web presence engineered for luxury hospitality standards. The architecture is deliberately IBE-agnostic in Phase 1, yet structurally primed for seamless booking engine integration in a future release. Every decision herein prioritizes brand integrity, performance, security, and long-term scalability over short-term convenience.

---

## Phase 1: Discovery & Architecture Design

### Overview

This phase establishes the intellectual and technical foundation upon which all subsequent work is built. No line of code is written without a ratified architecture. The output is a living blueprint — version-controlled, peer-reviewed, and signed off by all principal stakeholders before development begins.

---

### 1.1 Stakeholder Discovery & Brand Audit

- **Brand Immersion Workshops:** Conduct a minimum of three structured sessions with Bestone Hotel's brand, marketing, and operations leadership to extract brand voice, visual identity hierarchy, property differentiation pillars, and the emotional journey the platform must convey
- **Competitor Landscape Analysis:** Audit digital platforms of Aman Resorts, Rosewood Hotels, Six Senses, and Auberge Resorts as reference benchmarks for interaction design, content architecture, and inquiry UX
- **Content Inventory:** Catalog existing photography assets, copywriting, property fact sheets, amenity lists, and any existing digital collateral across all properties — identifying gaps requiring new production
- **Stakeholder Persona Mapping:** Define primary user personas (e.g., luxury leisure traveler, corporate travel manager, wedding planner, event coordinator) with detailed behavioral and motivational profiles to guide UX decisions
- **Regulatory & Compliance Discovery:** Identify applicable data privacy regulations per geographic presence (GDPR if any EU guests are targeted, CCPA for California residents, CAN-SPAM, ADA/WCAG 2.1 AA accessibility requirements)

---

### 1.2 Information Architecture & Sitemap Design

**Global Navigation Hierarchy:**

```
bestone.com/
├── [Brand Landing — Hero Experience]
├── /hotels/
│   ├── /[property-slug]/                  → Individual Property Landing
│   │   ├── /rooms-and-suites/             → Room Catalog per Property
│   │   │   └── /[room-slug]/             → Individual Room Detail
│   │   ├── /dining/                       → F&B per Property
│   │   ├── /experiences/                  → Curated Experiences per Property
│   │   ├── /wellness/                     → Spa & Wellness per Property
│   │   ├── /events-and-weddings/          → Private Events per Property
│   │   └── /gallery/                      → Visual Gallery per Property
├── /collection/                           → Brand-level property showcase
├── /stories/                              → Editorial / Long-form Brand Content
├── /reserve/                              → Centralized Inquiry Capture Form
│   └── /[property-slug]/reserve/          → Property-specific Inquiry Form
├── /gift-cards/                           → Static page (Phase 1)
├── /loyalty/                              → Teaser/waitlist page (Phase 1)
├── /about/
├── /careers/
├── /press/
└── /contact/
```

- Each `/hotels/[property-slug]/` instance operates as a **micro-site within the macro-site** — sharing the global navigation shell but rendering a fully individualized visual identity (color palette, typography accent, hero art direction)
- The `/reserve/` route acts as the **single source of truth for all inquiry capture** — no third-party redirect occurs in Phase 1

---

### 1.3 Multi-Property Data Architecture & Content Modeling

**Core Principle:** The data model must be property-centric at the leaf level and brand-centric at the aggregate level, with a strict separation of concerns that mirrors how a future IBE would consume room and rate data.

#### Property Entity Model

```typescript
// Core Property Entity
interface Property {
  id: string; // UUID v4 — future IBE foreign key anchor
  slug: string; // URL-safe identifier e.g. "bestone-aspen"
  legalName: string; // Official business name
  displayName: string; // Brand-facing name e.g. "Bestone Aspen"
  tagline: string; // Single-line brand descriptor
  brand: 'bestone'; // Supports future multi-brand expansion
  status: 'active' | 'coming_soon' | 'seasonal_closure' | 'archived';
  locale: {
    address: PostalAddress;
    coordinates: GeoCoordinates; // lat/lng for future map integrations
    timezone: string; // IANA timezone identifier
    currency: CurrencyCode; // ISO 4217 — IBE readiness
    locale: string; // BCP 47 language tag
  };
  identity: PropertyIdentity; // Visual brand identity
  amenities: AmenityCategory[];
  rooms: Room[];
  diningVenues: DiningVenue[];
  experienceOfferings: Experience[];
  wellnessOfferings: WellnessOffering[];
  eventSpaces: EventSpace[];
  media: MediaLibrary;
  seo: SEOConfiguration;
  inquiryConfiguration: InquiryConfig; // Phase 1 inquiry routing rules
  ibeConfiguration?: IBEConfig; // Phase 2+ — nullable in Phase 1
  metadata: EntityMetadata;
}

// Visual Identity per Property
interface PropertyIdentity {
  primaryColor: HexColor;
  secondaryColor: HexColor;
  accentColor: HexColor;
  fontFamily: {
    heading: string; // e.g., "Cormorant Garamond"
    body: string; // e.g., "Jost"
    accent: string; // e.g., "Playfair Display SC"
  };
  logoVariants: {
    primary: MediaAsset;
    reversed: MediaAsset;
    monogram: MediaAsset;
  };
  heroNarrative: string; // Long-form property story for hero overlay
}

// Room Entity — Structured for future IBE rate plan mapping
interface Room {
  id: string; // UUID v4
  propertyId: string; // Foreign key to Property
  slug: string;
  name: string;
  category: RoomCategory; // "suite" | "deluxe" | "signature" | "villa"
  ibeRoomTypeCode?: string; // NULLABLE — future IBE room type code field
  squareFeet: number;
  maxOccupancy: OccupancySpec;
  bedConfiguration: BedConfig[];
  floorLevel?: number;
  viewType: string[];
  featuredAmenities: string[];
  description: RichTextContent;
  media: MediaLibrary;
  startingFromRate?: {
    // Display-only, non-live pricing (Phase 1)
    amount: number;
    currency: CurrencyCode;
    qualifier: string; // e.g., "Starting from, per night"
    disclaimer: string; // "Rates subject to availability. Contact us to reserve."
  };
  seo: SEOConfiguration;
}
```

#### Inquiry Entity Model (Phase 1 Core Persistence Layer)

```typescript
// Reservation Inquiry — Primary lead capture entity
interface ReservationInquiry {
  id: string; // UUID v4
  referenceNumber: string; // Human-readable e.g. "BES-2024-000847"
  submittedAt: ISO8601DateTime;
  status: InquiryStatus;
  channel: 'web_form' | 'email' | 'phone_callback';

  // Property targeting
  targetPropertyId: string;
  targetPropertyName: string;
  targetRoomId?: string; // If guest came from room detail page
  targetRoomName?: string;

  // Guest profile
  guest: {
    firstName: string;
    lastName: string;
    email: string; // Encrypted at rest
    phone?: string; // Encrypted at rest
    country: string; // ISO 3166-1 alpha-2
    preferredContactMethod: 'email' | 'phone' | 'whatsapp';
    preferredContactTime?: string;
  };

  // Stay parameters
  stayDetails: {
    checkInDate: ISO8601Date;
    checkOutDate: ISO8601Date;
    nights: number; // Computed, stored for query performance
    adults: number;
    children: number;
    childrenAges?: number[];
    specialOccasion?: OccasionType;
    specialRequests?: string; // Max 2000 chars, sanitized
    budgetIndicator?: BudgetRange; // Optional qualification field
    packageInterest?: string[]; // e.g., ["honeymoon", "spa_package"]
  };

  // Attribution & analytics
  attribution: {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    referrer?: string;
    userAgent: string;
    ipAddress: string; // Hashed for GDPR compliance
    sessionId: string;
  };

  // Compliance
  compliance: {
    gdprConsentGiven: boolean;
    gdprConsentTimestamp: ISO8601DateTime;
    marketingOptIn: boolean;
    dataRetentionExpiry: ISO8601Date; // Default: 36 months post-submission
  };

  // CRM readiness
  crmSyncStatus?: 'pending' | 'synced' | 'failed' | 'not_applicable';
  crmRecordId?: string; // Phase 2 CRM integration hook
  assignedTo?: string; // Staff member UUID for Phase 2 assignment
  internalNotes?: string; // Staff-only field, not logged in audit trail as guest data
  followUpScheduledAt?: ISO8601DateTime;
}

type InquiryStatus =
  | 'submitted' // Initial state
  | 'acknowledged' // Auto-confirmation sent
  | 'under_review' // Staff reviewing
  | 'responded' // Staff has replied
  | 'awaiting_guest' // Awaiting guest response
  | 'converted' // Booking confirmed
  | 'lost' // Guest did not proceed
  | 'duplicate' // Identified as duplicate submission
  | 'spam'; // Flagged by honeypot or rate limiter
```

---

### 1.4 System Architecture Design

#### Technology Stack Selection & Rationale

| Layer                  | Technology                           | Rationale                                           |
| ---------------------- | ------------------------------------ | --------------------------------------------------- |
| **Frontend Framework** | Next.js 14 (App Router)              | SSG/ISR for performance, SEO, and scalable routing  |
| **Language**           | TypeScript (strict mode)             | Type safety across all entity models                |
| **Styling**            | Tailwind CSS + CSS Custom Properties | Per-property theming via CSS variables              |
| **CMS**                | Sanity.io (hosted)                   | Structured content, GROQ queries, real-time preview |
| **Database**           | PostgreSQL 16 (via Supabase or RDS)  | ACID compliance for inquiry records                 |
| **ORM**                | Prisma                               | Type-safe DB access, migration management           |
| **File Storage**       | Cloudinary                           | Luxury-grade image transformation pipeline          |
| **Email Service**      | Postmark                             | Transactional email with delivery guarantees        |
| **Auth (Admin)**       | NextAuth.js + Supabase Auth          | Secure admin dashboard access                       |
| **Hosting**            | Vercel (Edge Network)                | Global CDN, ISR, preview deployments                |
| **Search**             | Algolia (Phase 2 placeholder)        | Property/experience search capability               |
| **Monitoring**         | Datadog + Sentry                     | Performance + error tracking                        |
| **Analytics**          | Plausible Analytics                  | Privacy-compliant, GDPR-safe                        |

#### Architecture Diagram (Described)

```
┌─────────────────────────────────────────────────────────────┐
│                    GLOBAL EDGE NETWORK (Vercel CDN)          │
│         ┌──────────┐  ┌──────────┐  ┌──────────┐           │
│         │ Edge NY  │  │ Edge LA  │  │ Edge CH  │           │
└─────────┴──────────┴──┴──────────┴──┴──────────┴───────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│               NEXT.JS APPLICATION LAYER                      │
│  ┌───────────────┐  ┌───────────────┐  ┌─────────────────┐ │
│  │  Static Pages  │  │  ISR Pages    │  │  API Routes     │ │
│  │  (SSG)        │  │  (60s reval.) │  │  /api/inquiries │ │
│  │  - Homepage   │  │  - Property   │  │  /api/admin/*   │ │
│  │  - About      │  │    detail     │  │  /api/webhooks  │ │
│  │  - Stories    │  │  - Room pages │  │                 │ │
│  └───────────────┘  └───────────────┘  └─────────────────┘ │
└───────────────────────────────┬─────────────────────────────┘
                                │
              ┌─────────────────┼─────────────────┐
              │                 │                 │
              ▼                 ▼                 ▼
┌─────────────────┐  ┌──────────────────┐  ┌────────────────┐
│   SANITY CMS    │  │  POSTGRESQL DB   │  │  CLOUDINARY    │
│   (Content)     │  │  (Inquiries)     │  │  (Media CDN)   │
│                 │  │                  │  │                │
│  - Properties   │  │  - inquiries     │  │  - Hero videos │
│  - Rooms        │  │  - audit_logs    │  │  - Room photos │
│  - Experiences  │  │  - admin_users   │  │  - Transforms  │
│  - Stories      │  │  - sessions      │  │                │
└─────────────────┘  └──────────────────┘  └────────────────┘
```

---

### 1.5 Security Posture Design

**Threat Model for Phase 1:**

- **Primary attack surfaces:** Inquiry form submission endpoint, admin dashboard, CMS webhook endpoints
- **Data sensitivity classification:** Guest PII (High), inquiry content (Medium), property content (Low)

**Security Controls to be implemented from Day 1:**

```
Authentication & Authorization:
├── Admin dashboard: MFA-enforced, role-based access (RBAC)
│   ├── Roles: super_admin, property_manager, reservations_agent, content_editor
│   └── Property-scoped permissions (manager can only view their property's inquiries)
├── CMS webhooks: HMAC-SHA256 signature validation on all Sanity webhooks
├── API routes: Rate-limited per IP (100 req/15min for public, 1000 for admin)
└── Session tokens: Rotating, HttpOnly, Secure, SameSite=Strict cookies

Data Protection:
├── Encryption at rest: AES-256 for PII fields (email, phone) via column-level encryption
├── Encryption in transit: TLS 1.3 enforced, HSTS with 1-year max-age preload
├── Database: Private VPC, no public exposure, connection via connection pooler only
└── Backups: Automated daily encrypted backups, 30-day retention, separate AWS region

Input Security:
├── Server-side validation: Zod schema validation on all API inputs
├── SQL injection: Parameterized queries via Prisma (ORM eliminates raw SQL risks)
├── XSS prevention: Content Security Policy (CSP) headers, DOMPurify for any rich text
├── CSRF protection: Double-submit cookie pattern on all forms
├── Honeypot fields: Hidden form fields + time-on-page check to defeat bots
└── reCAPTCHA v3: Score-based bot detection on inquiry submission

Infrastructure:
├── WAF: Cloudflare WAF rules in front of Vercel deployment
├── DDoS mitigation: Cloudflare Pro (rate limiting, challenge pages)
├── Secrets management: Vercel Environment Variables + Doppler for secret rotation
└── Dependency scanning: Dependabot + Snyk CI integration from Sprint 1
```

---

### Key Milestones & Deliverables — Phase 1

- [ ] **D1.1** — Signed Brand Discovery Workshop Notes (PDF, stakeholder-approved)
- [ ] **D1.2** — Competitor Analysis Report with UX Benchmark Matrix
- [ ] **D1.3** — Information Architecture Sitemap (Figma/Miro, version-controlled)
- [ ] **D1.4** — Full Data Model Specification Document (TypeScript interfaces + ERD)
- [ ] **D1.5** — System Architecture Decision Record (ADR) Document
- [ ] **D1.6** — Technology Stack Justification Document with alternatives considered
- [ ] **D1.7** — Security Threat Model & Controls Specification
- [ ] **D1.8** — Monorepo initialized (`bestone-platform`) with ESLint, Prettier, Husky pre-commit hooks, and CI/CD pipeline skeleton
- [ ] **D1.9** — Infrastructure-as-Code templates (Terraform or Pulumi) for all cloud resources
- [ ] **D1.10** — Signed Project Charter and Phase Gate approval from brand leadership

---

### Estimated Timeline — Phase 1

**Duration: 4 Weeks (Weeks 1–4)**

- Week 1: Stakeholder workshops, brand immersion, competitor audit
- Week 2: IA design, data modeling, architecture drafting
- Week 3: Security posture design, stack validation, ADR writing
- Week 4: Monorepo setup, CI/CD skeleton, stakeholder review and Phase Gate sign-off

---

### Critical Dependencies & Risks — Phase 1

| Risk                                                                              | Severity | Likelihood | Mitigation                                                                                          |
| --------------------------------------------------------------------------------- | -------- | ---------- | --------------------------------------------------------------------------------------------------- |
| Stakeholder unavailability during brand workshops                                 | High     | Medium     | Schedule all sessions at project kickoff, record all workshops, require minimum quorum for sign-off |
| Brand identity assets not production-ready (low-res logos, incomplete guidelines) | High     | High       | Asset audit in Week 1; contract creative agency for asset production if gap exists                  |
| Multi-property scope creep (additional properties added mid-discovery)            | Medium   | Medium     | Lock property count at Phase Gate; additional properties are documented as Phase 1.5 scope          |
| Disagreement on CMS platform (internal IT preference vs. headless CMS)            | Medium   | Low        | Present scored evaluation matrix of 3 CMS options (Sanity, Contentful, Prismic) in ADR              |
| GDPR/privacy requirements discovered late causing rework                          | High     | Low        | Engage privacy counsel in Week 1; integrate compliance requirements into data model before any code |

---

### Required Team Roles — Phase 1

| Role                             | Allocation | Responsibility                                               |
| -------------------------------- | ---------- | ------------------------------------------------------------ |
| Principal Systems Architect      | 100%       | Data modeling, architecture decisions, ADR authorship        |
| Senior Project Manager           | 100%       | Workshop facilitation, stakeholder management, risk register |
| Lead UX Strategist               | 75%        | IA design, persona mapping, journey mapping                  |
| Senior Security Engineer         | 50%        | Threat modeling, security controls specification             |
| DevOps / Infrastructure Engineer | 50%        | Monorepo setup, CI/CD, IaC templates                         |
| Brand Consultant (Client-side)   | 25%        | Brand validation, asset provision                            |

---

---

## Phase 2: MVP / Phase 1 Development

### Overview

This phase transforms the architectural blueprint into a functioning, production-quality digital product. Development is sprint-based (2-week sprints), with a living staging environment updated continuously. The final output is a feature-complete, performance-optimized, fully content-managed platform ready for QA entry.

---

### 2.1 Development Environment & Repository Structure

#### Monorepo Architecture

```
bestone-platform/
├── apps/
│   ├── web/                           # Next.js 14 frontend application
│   │   ├── app/                       # App Router directory
│   │   │   ├── (brand)/              # Brand-level route group
│   │   │   │   ├── page.tsx          # Homepage
│   │   │   │   ├── layout.tsx        # Root layout with global nav/footer
│   │   │   │   ├── collection/       # Property showcase
│   │   │   │   ├── stories/          # Editorial content
│   │   │   │   └── about/
│   │   │   ├── hotels/               # Property route group
│   │   │   │   └── [propertySlug]/   # Dynamic property routes
│   │   │   │       ├── page.tsx      # Property landing
│   │   │   │       ├── layout.tsx    # Property-scoped layout (injects identity)
│   │   │   │       ├── rooms-and-suites/
│   │   │   │       │   └── [roomSlug]/
│   │   │   │       ├── dining/
│   │   │   │       ├── experiences/
│   │   │   │       ├── wellness/
│   │   │   │       └── gallery/
│   │   │   ├── reserve/              # Inquiry form routes
│   │   │   │   ├── page.tsx          # Brand-level inquiry
│   │   │   │   └── [propertySlug]/   # Property-prefilled inquiry
│   │   │   └── api/                  # Next.js API Routes
│   │   │       ├── inquiries/
│   │   │       │   ├── route.ts      # POST — submit inquiry
│   │   │       │   └── [id]/
│   │   │       │       └── route.ts  # GET/PATCH — admin operations
│   │   │       ├── revalidate/       # Sanity webhook ISR revalidation
│   │   │       │   └── route.ts
│   │   │       └── admin/
│   │   │           ├── auth/[...nextauth]/
│   │   │           └── export/       # CSV export for reservations team
│   │   ├── components/
│   │   │   ├── brand/               # Global brand components
│   │   │   ├── property/            # Property-specific components
│   │   │   ├── forms/               # Inquiry form components
│   │   │   ├── ui/                  # Atomic design system components
│   │   │   └── admin/               # Admin dashboard components
│   │   ├── lib/
│   │   │   ├── sanity/              # Sanity client, GROQ queries
│   │   │   ├── db/                  # Prisma client, query helpers
│   │   │   ├── email/               # Postmark email templates
│   │   │   ├── validation/          # Zod schemas (shared with API layer)
│   │   │   └── utils/
│   │   └── styles/
│   │       ├── globals.css          # CSS custom properties, base styles
│   │       └── themes/
│   │           ├── base.css         # Default brand tokens
│   │           ├── aspen.css        # Property-specific overrides
│   │           └── [property].css
│   └── admin/                       # Standalone admin dashboard (optional split)
├── packages/
│   ├── types/                        # Shared TypeScript type definitions
│   ├── validation/                   # Shared Zod schemas
│   ├── email-templates/              # React Email template components
│   └── config/                       # Shared ESLint, TypeScript configs
├── studio/                           # Sanity Studio (CMS interface)
│   ├── schemas/                      # Content schemas
│   └── sanity.config.ts
├── prisma/
│   ├── schema.prisma                 # Database schema
│   └── migrations/                   # Version-controlled migrations
├── terraform/                        # Infrastructure as Code
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                   # Lint, type-check, test on PR
│   │   ├── deploy-staging.yml       # Auto-deploy to staging on main merge
│   │   └── deploy-production.yml    # Manual trigger for production deployment
│   └── CODEOWNERS                   # Require senior review for critical paths
├── docs/                             # Architecture Decision Records, runbooks
└── package.json                      # Turborepo workspace root
```

---

### 2.2 Database Schema Design (PostgreSQL / Prisma)

```prisma
// prisma/schema.prisma

generator client {
  provider        = "prisma-client-js"
  previewFeatures = ["postgresqlExtensions"]
}

datasource db {
  provider   = "postgresql"
  url        = env("DATABASE_URL")
  extensions = [pgcrypto, uuid_ossp]
}

// ─── PROPERTIES (Reference data — CMS is source of truth, DB stores IDs for FK integrity) ───

model Property {
  id          String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  sanityId    String   @unique                // Links to Sanity document ID
  slug        String   @unique
  displayName String
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  inquiries   ReservationInquiry[]
  adminUsers  PropertyAdminAccess[]

  @@map("properties")
}

// ─── RESERVATION INQUIRIES ─────────────────────────────────────────────────────────────────

model ReservationInquiry {
  id              String        @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  referenceNumber String        @unique @default(dbgenerated("'BES-' || TO_CHAR(NOW(), 'YYYY') || '-' || LPAD(nextval('inquiry_ref_seq')::TEXT, 6, '0')"))

  // Property association
  property        Property      @relation(fields: [propertyId], references: [id])
  propertyId      String        @db.Uuid
  targetRoomId    String?       // Sanity room document ID (no FK — CMS managed)
  targetRoomName  String?

  // Status
  status          InquiryStatus @default(submitted)
  channel         String        @default("web_form")

  // Guest PII — encrypted at column level via application-layer encryption
  // Raw values NEVER stored in plaintext
  guestFirstName      String
  guestLastName       String
  guestEmailEncrypted Bytes                   // AES-256-GCM encrypted
  guestEmailHmac      String                  // For duplicate detection without decryption
  guestPhoneEncrypted Bytes?                  // Nullable
  guestCountry        String                  @db.Char(2)   // ISO 3166-1
  preferredContact    String                  @default("email")
  preferredContactTime String?

  // Stay details
  checkInDate         DateTime               @db.Date
  checkOutDate        DateTime               @db.Date
  nights              Int                    // Computed and stored
  adults              Int                    @default(2)
  children            Int                    @default(0)
  childrenAges        Int[]
  specialOccasion     String?
  specialRequests     String?                @db.VarChar(2000)
  budgetIndicator     String?
  packageInterest     String[]

  // Attribution
  utmSource           String?
  utmMedium           String?
  utmCampaign         String?
  referrer            String?
  userAgent           String?
  ipAddressHashed     String                 // SHA-256 hashed, not reversible
  sessionId           String

  // Compliance
  gdprConsent         Boolean                @default(false)
  gdprConsentAt       DateTime
  marketingOptIn      Boolean                @default(false)
  dataRetentionExpiry DateTime               // Set to now() + 3 years on insert

  // CRM readiness hooks (nullable, unused in Phase 1)
  crmSyncStatus       CrmSyncStatus?
  crmRecordId         String?

  // Staff operations
  assignedToUserId    String?                @db.Uuid
  internalNotes       String?
  followUpAt          DateTime?
  respondedAt         DateTime?

  // Timestamps
  submittedAt         DateTime               @default(now())
  updatedAt           DateTime               @updatedAt

  // Relations
  auditLogs           InquiryAuditLog[]
  emailNotifications  EmailNotification[]

  @@index([propertyId])
  @@index([status])
  @@index([submittedAt])
  @@index([guestEmailHmac])        // Fast duplicate detection
  @@index([checkInDate, checkOutDate])
  @@map("reservation_inquiries")
}

enum InquiryStatus {
  submitted
  acknowledged
  under_review
  responded
  awaiting_guest
  converted
  lost
  duplicate
  spam

  @@map("inquiry_status")
}

enum CrmSyncStatus {
  pending
  synced
  failed
  not_applicable

  @@map("crm_sync_status")
}

// ─── AUDIT LOG ────────────────────────────────────────────────────────────────────────────

model InquiryAuditLog {
  id          String             @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  inquiry     ReservationInquiry @relation(fields: [inquiryId], references: [id])
  inquiryId   String             @db.Uuid
  actorId     String?            @db.Uuid        // Null for system actions
  actorType   String             @default("system") // "system" | "admin" | "webhook"
  action      String             // e.g., "STATUS_CHANGED", "NOTE_ADDED", "EMAIL_SENT"
  previousValue Json?
  newValue    Json?
  metadata    Json?
  createdAt   DateTime           @default(now())

  @@index([inquiryId])
  @@index([createdAt])
  @@map("inquiry_audit_logs")
}

// ─── EMAIL NOTIFICATIONS ─────────────────────────────────────────────────────────────────

model EmailNotification {
  id              String             @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  inquiry         ReservationInquiry @relation(fields: [inquiryId], references: [id])
  inquiryId       String             @db.Uuid
  recipientType   String             // "guest" | "staff" | "property_manager"
  recipientEmail  String             // Staff email stored plaintext; guest email derived from inquiry
  templateId      String             // Postmark template ID
  postmarkMessageId String?          // For delivery tracking
  status          String             @default("queued")  // queued | sent | failed | bounced
  sentAt          DateTime?
  createdAt       DateTime           @default(now())

  @@index([inquiryId])
  @@map("email_notifications")
}

// ─── ADMIN USERS ──────────────────────────────────────────────────────────────────────────

model AdminUser {
  id            String                @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  email         String                @unique
  name          String
  role          AdminRole
  isActive      Boolean               @default(true)
  mfaEnabled    Boolean               @default(false)
  lastLoginAt   DateTime?
  createdAt     DateTime              @default(now())
  updatedAt     DateTime              @updatedAt

  propertyAccess PropertyAdminAccess[]
  sessions       AdminSession[]

  @@map("admin_users")
}

enum AdminRole {
  super_admin
  property_manager
  reservations_agent
  content_editor

  @@map("admin_role")
}

model PropertyAdminAccess {
  id         String    @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  user       AdminUser @relation(fields: [userId], references: [id])
  userId     String    @db.Uuid
  property   Property  @relation(fields: [propertyId], references: [id])
  propertyId String    @db.Uuid

  @@unique([userId, propertyId])
  @@map("property_admin_access")
}

model AdminSession {
  id        String    @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  user      AdminUser @relation(fields: [userId], references: [id])
  userId    String    @db.Uuid
  token     String    @unique
  expiresAt DateTime
  createdAt DateTime  @default(now())
  ipAddress String
  userAgent String

  @@index([token])
  @@index([userId])
  @@map("admin_sessions")
}
```

---

### 2.3 CMS Content Modeling (Sanity.io)

#### Property Schema

```javascript
// studio/schemas/property.ts
export const property = {
  name: 'property',
  title: 'Property',
  type: 'document',
  groups: [
    { name: 'identity', title: 'Brand Identity', default: true },
    { name: 'content', title: 'Content & Story' },
    { name: 'rooms', title: 'Rooms & Suites' },
    { name: 'amenities', title: 'Amenities & Offerings' },
    { name: 'media', title: 'Media & Gallery' },
    { name: 'seo', title: 'SEO & Metadata' },
    { name: 'configuration', title: 'Configuration' },
  ],
  fields: [
    // Identity Group
    {
      name: 'displayName',
      type: 'string',
      group: 'identity',
      validation: (Rule) => Rule.required(),
    },
    { name: 'slug', type: 'slug', options: { source: 'displayName' }, group: 'identity' },
    {
      name: 'tagline',
      type: 'string',
      group: 'identity',
      description: 'Single line. Max 80 chars.',
    },
    {
      name: 'brandNarrative',
      type: 'text',
      group: 'identity',
      rows: 5,
      description: 'Hero overlay copy. Max 200 chars.',
    },
    {
      name: 'visualIdentity',
      type: 'object',
      group: 'identity',
      fields: [
        { name: 'primaryColor', type: 'string', description: 'Hex code e.g. #1A1A2E' },
        { name: 'secondaryColor', type: 'string' },
        { name: 'accentColor', type: 'string' },
        {
          name: 'headingFont',
          type: 'string',
          options: {
            list: ['Cormorant Garamond', 'Playfair Display', 'Libre Baskerville', 'EB Garamond'],
          },
        },
        { name: 'logoLight', type: 'image', options: { hotspot: true } },
        { name: 'logoDark', type: 'image', options: { hotspot: true } },
        { name: 'logoMonogram', type: 'image', options: { hotspot: true } },
      ],
    },

    // Content Group
    {
      name: 'heroVideoUrl',
      type: 'url',
      group: 'content',
      description: 'Cloudinary video URL (MP4, max 30s, <15MB)',
    },
    { name: 'heroImage', type: 'image', group: 'content', options: { hotspot: true } },
    {
      name: 'storyBlocks',
      type: 'array',
      group: 'content',
      of: [{ type: 'storyBlock' }],
      description: 'Editorial content blocks that tell the property story. Min 3, max 8.',
    },

    // Amenities Group
    {
      name: 'amenityCategories',
      type: 'array',
      group: 'amenities',
      of: [{ type: 'amenityCategory' }],
    },
    {
      name: 'diningVenues',
      type: 'array',
      group: 'amenities',
      of: [{ type: 'diningVenue' }],
    },
    {
      name: 'experienceOfferings',
      type: 'array',
      group: 'amenities',
      of: [{ type: 'experience' }],
    },

    // SEO Group
    {
      name: 'seo',
      type: 'object',
      group: 'seo',
      fields: [
        { name: 'metaTitle', type: 'string' },
        { name: 'metaDescription', type: 'string', description: 'Max 160 chars' },
        { name: 'ogImage', type: 'image' },
        { name: 'canonicalUrl', type: 'url' },
        { name: 'noIndex', type: 'boolean', initialValue: false },
      ],
    },

    // Configuration Group
    {
      name: 'dbPropertyId',
      type: 'string',
      group: 'configuration',
      description: 'UUID from PostgreSQL properties table. Set on property creation.',
    },
    {
      name: 'status',
      type: 'string',
      group: 'configuration',
      options: { list: ['active', 'coming_soon', 'seasonal_closure'] },
      initialValue: 'active',
    },
    {
      name: 'inquiryConfig',
      type: 'object',
      group: 'configuration',
      fields: [
        {
          name: 'notificationEmail',
          type: 'string',
          description: 'Reservations team email for this property',
        },
        { name: 'autoReplyEnabled', type: 'boolean', initialValue: true },
        {
          name: 'leadTimeMinDays',
          type: 'number',
          initialValue: 2,
          description: 'Minimum days advance notice for inquiry',
        },
        {
          name: 'customFormFields',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'Additional custom fields for property-specific inquiries',
        },
      ],
    },
  ],
  preview: {
    select: { title: 'displayName', subtitle: 'status', media: 'heroImage' },
  },
};
```

#### Room Schema

```javascript
// studio/schemas/room.ts
export const room = {
  name: 'room',
  title: 'Room / Suite',
  type: 'document',
  fields: [
    {
      name: 'property',
      type: 'reference',
      to: [{ type: 'property' }],
      validation: (Rule) => Rule.required(),
    },
    { name: 'name', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', type: 'slug', options: { source: 'name' } },
    {
      name: 'category',
      type: 'string',
      options: {
        list: [
          'Standard',
          'Deluxe',
          'Superior',
          'Junior Suite',
          'Suite',
          'Signature Suite',
          'Villa',
          'Penthouse',
        ],
      },
    },
    // IBE-readiness field — populated in Phase 2 during IBE integration
    {
      name: 'ibeRoomTypeCode',
      type: 'string',
      description:
        '⚠️ Phase 2 IBE Integration: Leave blank in Phase 1. Will store IBE room type code for rate plan mapping.',
    },
    { name: 'squareFeet', type: 'number' },
    {
      name: 'maxOccupancy',
      type: 'object',
      fields: [
        { name: 'adults', type: 'number' },
        { name: 'children', type: 'number' },
      ],
    },
    { name: 'bedConfiguration', type: 'string' },
    { name: 'viewType', type: 'array', of: [{ type: 'string' }] },
    { name: 'shortDescription', type: 'text', rows: 3 },
    { name: 'fullDescription', type: 'array', of: [{ type: 'block' }] },
    { name: 'featuredAmenities', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'displayRate',
      type: 'object',
      description: 'Display-only starting rate. NOT connected to live pricing.',
      fields: [
        { name: 'amount', type: 'number' },
        { name: 'currency', type: 'string', initialValue: 'USD' },
        { name: 'qualifier', type: 'string', initialValue: 'Starting from, per night' },
        {
          name: 'disclaimer',
          type: 'string',
          initialValue: 'Rates subject to availability. Contact us to reserve.',
        },
        { name: 'showRate', type: 'boolean', initialValue: true },
      ],
    },
    { name: 'heroImage', type: 'image', options: { hotspot: true } },
    { name: 'gallery', type: 'array', of: [{ type: 'captionedImage' }] },
    { name: 'sortOrder', type: 'number', description: 'Lower number appears first' },
    { name: 'isPublished', type: 'boolean', initialValue: false },
    { name: 'seo', type: 'seoFields' },
  ],
};
```

---

### 2.4 Frontend Development — Performance Optimization Strategy

**Target Performance Metrics (Luxury Standard):**

- Largest Contentful Paint (LCP): < 1.8 seconds on 4G connection
- Cumulative Layout Shift (CLS): < 0.05
- Interaction to Next Paint (INP): < 100ms
- First Contentful Paint (FCP): < 0.8 seconds
- Time to Interactive (TTI): < 2.5 seconds
- Core Web Vitals: All "Good" threshold
- Google PageSpeed Score: ≥ 95 (Mobile), ≥ 98 (Desktop)

**Optimization Implementation Techniques:**

```typescript
// 1. Per-property CSS theme injection via layout.tsx
// apps/web/app/hotels/[propertySlug]/layout.tsx

import { getPropertyBySlug } from '@/lib/sanity/queries'

export default async function PropertyLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { propertySlug: string }
}) {
  const property = await getPropertyBySlug(params.propertySlug)

  // CSS custom properties injected at layout level
  // Eliminates JS-based theming flicker; no hydration mismatch
  const cssVariables = {
    '--color-primary': property.visualIdentity.primaryColor,
    '--color-secondary': property.visualIdentity.secondaryColor,
    '--color-accent': property.visualIdentity.accentColor,
    '--font-heading': `'${property.visualIdentity.headingFont}', serif`,
  } as React.CSSProperties

  return (
    <div style={cssVariables} className="property-root" data-property={params.propertySlug}>
      {children}
    </div>
  )
}

// 2. ISR configuration for property pages
// Revalidates every 60 seconds — near real-time CMS updates without rebuild
export const revalidate = 60

// 3. generateStaticParams for build-time generation of all property/room paths
export async function generateStaticParams() {
  const properties = await getAllPropertySlugs()
  return properties.map(p => ({ propertySlug: p.slug }))
}
```

**Image Optimization Pipeline:**

```typescript
// Cloudinary transformation pipeline for luxury-grade image serving
// apps/web/lib/cloudinary/transforms.ts

export const imageTransforms = {
  // Hero images: WebP with AVIF fallback, progressive loading
  hero: (publicId: string) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/` +
    `f_auto,q_auto:best,w_auto,dpr_auto,c_fill,g_auto/` +
    `e_improve,e_sharpen:30/${publicId}`,

  // Room gallery: Multiple breakpoint variants
  roomGallery: (publicId: string, width: number) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/` +
    `f_auto,q_auto:good,w_${width},c_fill,g_auto,ar_4:3/${publicId}`,

  // Thumbnail grid: Low quality for quick paint, progressive enhancement
  thumbnail: (publicId: string) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/` +
    `f_auto,q_auto:eco,w_600,c_fill,g_auto/${publicId}`,

  // LQIP (Low Quality Image Placeholder) for blur-up effect
  lqip: (publicId: string) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/` +
    `f_auto,q_1,w_50,e_blur:1000/${publicId}`,
};

// Preload critical hero assets in document head
// apps/web/app/hotels/[propertySlug]/page.tsx
import { headers } from 'next/headers';

// Inject Link: preload headers for hero images
// Eliminates LCP delay for above-the-fold imagery
```

**Font Loading Strategy:**

```css
/* Subset fonts to only used character sets */
/* Load via next/font for zero layout shift */
/* apps/web/styles/globals.css */

@font-face {
  font-family: 'Cormorant Garamond';
  src: url('/fonts/CormorantGaramond-Light.woff2') format('woff2');
  font-weight: 300;
  font-style: normal;
  font-display: swap; /* Prevents invisible text during load */
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC;
}

/* Inter for body text — loaded via next/font/google for automatic optimization */
```

**Hero Video Strategy (Bandwidth-Sensitive):**

```typescript
// Serve video only on high-bandwidth connections
// Fall back to static hero image on slow connections
// apps/web/components/property/HeroSection.tsx

'use client'
import { useEffect, useState } from 'react'

export function HeroSection({ videoUrl, heroImage }: HeroProps) {
  const [shouldPlayVideo, setShouldPlayVideo] = useState(false)

  useEffect(() => {
    // Check connection quality before loading video
    const connection = (navigator as any).connection
    const isSlowConnection = connection?.saveData ||
      ['slow-2g', '2g', '3g'].includes(connection?.effectiveType)

    if (!isSlowConnection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShouldPlayVideo(true)
    }
  }, [])

  return (
    <section className="hero-section" role="banner">
      {shouldPlayVideo ? (
        <video
          autoPlay muted loop playsInline
          preload="metadata"              // Only load metadata initially
          className="hero-video"
          aria-hidden="true"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={heroImage}
          fill
          priority                        // LCP element — force preload
          quality={90}
          alt=""                          // Decorative image
          className="hero-image"
        />
      )}
    </section>
  )
}
```

---

### 2.5 Inquiry Form — API Route Implementation

```typescript
// apps/web/app/api/inquiries/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db/client';
import { encryptPII, hashForDeduplication } from '@/lib/encryption';
import { sendInquiryConfirmation, notifyReservationsTeam } from '@/lib/email';
import { rateLimit } from '@/lib/rate-limiter';
import { detectSpam } from '@/lib/spam-detection';
import { generateReferenceNumber } from '@/lib/utils';

// Strict Zod validation schema — mirrors TypeScript types
const InquirySubmissionSchema = z.object({
  propertyId: z.string().uuid(),
  targetRoomId: z.string().optional(),

  guest: z.object({
    firstName: z.string().min(1).max(100).trim(),
    lastName: z.string().min(1).max(100).trim(),
    email: z.string().email().toLowerCase().trim(),
    phone: z
      .string()
      .regex(/^\+?[\d\s\-()]{7,20}$/)
      .optional(),
    country: z.string().length(2).toUpperCase(),
    preferredContact: z.enum(['email', 'phone', 'whatsapp']).default('email'),
    preferredContactTime: z.string().max(100).optional(),
  }),

  stayDetails: z.object({
    checkInDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    checkOutDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    adults: z.number().int().min(1).max(20),
    children: z.number().int().min(0).max(20),
    childrenAges: z.array(z.number().int().min(0).max(17)).optional(),
    specialOccasion: z.string().max(100).optional(),
    specialRequests: z.string().max(2000).optional(),
    budgetIndicator: z
      .enum(['under_500', '500_1000', '1000_2500', '2500_plus', 'prefer_not_to_say'])
      .optional(),
    packageInterest: z.array(z.string()).max(10).optional(),
  }),

  // Honeypot field — must be empty for legitimate submissions
  _hp: z.string().max(0, 'Bot detected'),

  // Time-on-page check — reject if form submitted in < 5 seconds
  _formStartTime: z.number(),

  attribution: z.object({
    utmSource: z.string().optional(),
    utmMedium: z.string().optional(),
    utmCampaign: z.string().optional(),
    referrer: z.string().url().optional().or(z.literal('')),
    sessionId: z.string(),
  }),

  compliance: z.object({
    gdprConsent: z.literal(true, { errorMap: () => ({ message: 'GDPR consent is required' }) }),
    marketingOptIn: z.boolean().default(false),
  }),
});

export async function POST(request: NextRequest) {
  try {
    // 1. Rate limiting — per IP, 5 submissions per hour
    const rateLimitResult = await rateLimit(request, {
      windowMs: 60 * 60 * 1000,
      max: 5,
      identifier: 'inquiry-submission',
    });
    if (!rateLimitResult.success) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    // 2. Parse and validate body
    const body = await request.json();
    const validationResult = InquirySubmissionSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid form data', details: validationResult.error.flatten() },
        { status: 400 },
      );
    }

    const data = validationResult.data;

    // 3. Bot detection checks
    const timeOnPage = Date.now() - data._formStartTime;
    if (timeOnPage < 5000) {
      // Log as suspected bot but return success to avoid enumeration
      await logSuspectedBot(request, data);
      return NextResponse.json({ referenceNumber: generateReferenceNumber() }, { status: 200 });
    }

    const isSpam = await detectSpam(data, request);
    if (isSpam.confidence > 0.8) {
      await logSuspectedBot(request, data);
      return NextResponse.json({ referenceNumber: generateReferenceNumber() }, { status: 200 });
    }

    // 4. Check for duplicate submission (same email + property + check-in date)
    const emailHmac = hashForDeduplication(data.guest.email);
    const existingInquiry = await prisma.reservationInquiry.findFirst({
      where: {
        guestEmailHmac: emailHmac,
        propertyId: data.propertyId,
        checkInDate: new Date(data.stayDetails.checkInDate),
        submittedAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }, // Last 24h
      },
    });

    if (existingInquiry) {
      // Return the existing reference number — idempotent behavior
      return NextResponse.json(
        {
          referenceNumber: existingInquiry.referenceNumber,
          duplicate: true,
        },
        { status: 200 },
      );
    }

    // 5. Encrypt PII
    const emailEncrypted = await encryptPII(data.guest.email);
    const phoneEncrypted = data.guest.phone ? await encryptPII(data.guest.phone) : null;

    // 6. Calculate nights
    const checkIn = new Date(data.stayDetails.checkInDate);
    const checkOut = new Date(data.stayDetails.checkOutDate);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));

    if (nights < 1 || nights > 365) {
      return NextResponse.json({ error: 'Invalid stay duration' }, { status: 400 });
    }

    // 7. Create inquiry record
    const inquiry = await prisma.reservationInquiry.create({
      data: {
        propertyId: data.propertyId,
        targetRoomId: data.targetRoomId,
        status: 'submitted',
        channel: 'web_form',

        guestFirstName: data.guest.firstName,
        guestLastName: data.guest.lastName,
        guestEmailEncrypted: emailEncrypted,
        guestEmailHmac: emailHmac,
        guestPhoneEncrypted: phoneEncrypted,
        guestCountry: data.guest.country,
        preferredContact: data.guest.preferredContact,
        preferredContactTime: data.guest.preferredContactTime,

        checkInDate: checkIn,
        checkOutDate: checkOut,
        nights,
        adults: data.stayDetails.adults,
        children: data.stayDetails.children,
        childrenAges: data.stayDetails.childrenAges ?? [],
        specialOccasion: data.stayDetails.specialOccasion,
        specialRequests: data.stayDetails.specialRequests,
        budgetIndicator: data.stayDetails.budgetIndicator,
        packageInterest: data.stayDetails.packageInterest ?? [],

        utmSource: data.attribution.utmSource,
        utmMedium: data.attribution.utmMedium,
        utmCampaign: data.attribution.utmCampaign,
        referrer: data.attribution.referrer,
        userAgent: request.headers.get('user-agent') ?? '',
        ipAddressHashed: hashForDeduplication(
          request.headers.get('x-forwarded-for')?.split(',')[0] ?? '',
        ),
        sessionId: data.attribution.sessionId,

        gdprConsent: data.compliance.gdprConsent,
        gdprConsentAt: new Date(),
        marketingOptIn: data.compliance.marketingOptIn,
        dataRetentionExpiry: new Date(Date.now() + 3 * 365 * 24 * 60 * 60 * 1000),

        auditLogs: {
          create: {
            actorType: 'system',
            action: 'INQUIRY_SUBMITTED',
            newValue: { status: 'submitted', channel: 'web_form' },
          },
        },
      },
      include: { property: true },
    });

    // 8. Trigger async email notifications (non-blocking)
    // Using background jobs (Vercel Edge Functions / Inngest)
    await Promise.all([
      sendInquiryConfirmation({
        inquiryId: inquiry.id,
        guestEmail: data.guest.email,
        guestFirstName: data.guest.firstName,
        referenceNumber: inquiry.referenceNumber,
        propertyName: inquiry.property.displayName,
        checkInDate: data.stayDetails.checkInDate,
        checkOutDate: data.stayDetails.checkOutDate,
      }),
      notifyReservationsTeam({
        inquiryId: inquiry.id,
        referenceNumber: inquiry.referenceNumber,
        propertyId: data.propertyId,
      }),
    ]);

    // 9. Return success — never expose internal IDs to client
    return NextResponse.json(
      { referenceNumber: inquiry.referenceNumber, status: 'submitted' },
      { status: 201 },
    );
  } catch (error) {
    // Log to Sentry, return generic error to client
    console.error('[INQUIRY_SUBMISSION_ERROR]', error);
    return NextResponse.json(
      { error: 'An error occurred. Please try again or call us directly.' },
      { status: 500 },
    );
  }
}
```

---

### Key Milestones & Deliverables — Phase 2

- [ ] **D2.1** — Monorepo fully configured with all packages, Turborepo pipeline running
- [ ] **D2.2** — Prisma schema with all migrations applied to staging DB
- [ ] **D2.3** — Sanity Studio deployed with all content schemas validated
- [ ] **D2.4** — All static/ISR page routes implemented and generating correctly
- [ ] **D2.5** — Complete design system in Storybook (all 40+ UI components documented)
- [ ] **D2.6** — Inquiry form with full server-side validation, encryption, and email notifications
- [ ] **D2.7** — Admin dashboard with inquiry list, detail view, status management, and CSV export
- [ ] **D2.8** — GROQ queries documented and optimized with CDN caching headers
- [ ] **D2.9** — Cloudinary transformation pipeline configured for all image types
- [ ] **D2.10** — All properties content-loaded in Sanity (minimum viable content per property)
- [ ] **D2.11** — Lighthouse CI configured in CI pipeline with performance budget enforcement
- [ ] **D2.12** — Staging environment live at `staging.bestone.com` with password protection
- [ ] **D2.13** — All Sprint Review demos recorded and archived

---

### Estimated Timeline — Phase 2

**Duration: 10 Weeks (Weeks 5–14)**

| Sprint   | Weeks | Focus                                                                    |
| -------- | ----- | ------------------------------------------------------------------------ |
| Sprint 1 | 5–6   | Monorepo, DS foundations, property layout system, CMS schema setup       |
| Sprint 2 | 7–8   | Homepage, Collection page, Property landing pages (all properties)       |
| Sprint 3 | 9–10  | Room detail pages, Dining, Experiences, Wellness pages                   |
| Sprint 4 | 11–12 | Inquiry form (frontend + API), Admin dashboard                           |
| Sprint 5 | 13–14 | Editorial/Stories, remaining static pages, performance optimization pass |

---

### Critical Dependencies & Risks — Phase 2

| Risk                                                    | Severity | Likelihood | Mitigation                                                                                                                             |
| ------------------------------------------------------- | -------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Photography assets not delivered on schedule by client  | Critical | High       | Content-first sprint planning; use placeholder Unsplash imagery in development; hard deadline for asset delivery set at Sprint 3 start |
| Per-property CSS theming causing visual inconsistency   | High     | Medium     | Design system token audit every sprint; Chromatic visual regression testing from Sprint 1                                              |
| Admin dashboard scope expanding to include CRM features | High     | Medium     | Strict Sprint 1 scope lock; CRM is explicitly Phase 3 — document in writing                                                            |
| Database schema changes needed after Sprint 2           | Medium   | Medium     | Schema review gate before Sprint 3; all Prisma migrations reviewed by architect                                                        |
| GDPR consent flow rejected by privacy counsel           | High     | Low        | Legal review of consent flow design in Sprint 1; no form ships without sign-off                                                        |
| Slow Sanity API response times on cold start            | Medium   | Low        | Implement Sanity CDN + stale-while-revalidate caching; cache GROQ responses at edge                                                    |

---

### Required Team Roles — Phase 2

| Role                          | Allocation | Responsibility                                          |
| ----------------------------- | ---------- | ------------------------------------------------------- |
| Lead Frontend Engineer        | 100%       | Architecture, performance, component system leadership  |
| Senior Frontend Engineer (x2) | 100% each  | Page development, form implementation                   |
| Senior Backend Engineer       | 100%       | API routes, database, encryption, email service         |
| UI/UX Designer                | 100%       | Design system, page designs, interaction prototyping    |
| CMS Content Architect         | 75%        | Sanity schema design, content entry, query optimization |
| DevOps Engineer               | 50%        | CI/CD pipelines, staging environment, monitoring setup  |
| Senior Project Manager        | 100%       | Sprint ceremonies, risk management, stakeholder demos   |
| QA Engineer                   | 50%        | Test plan writing, regression suite setup               |

---

---

## Phase 3: Testing, QA & Security Audits

### Overview

No luxury hospitality platform launches under the Bestone brand without meeting the most rigorous quality standards. This phase runs in parallel with the final 2 weeks of development (Phase 2 Sprint 5) and extends 4 weeks beyond development completion. It encompasses functional testing, performance stress testing, penetration testing, accessibility auditing, and brand alignment review — each conducted by the appropriate specialist.

---

### 3.1 Test Strategy Architecture

**Testing Pyramid:**

```
                    ┌─────────────────────┐
                    │  E2E Tests (Playwright)  │  ~40 tests
                    │  Critical user journeys  │
                    └──────────┬──────────┘
                               │
               ┌───────────────┴───────────────┐
               │   Integration Tests (Vitest)   │  ~120 tests
               │   API routes, DB interactions  │
               └───────────────┬───────────────┘
                               │
          ┌────────────────────┴────────────────────┐
          │        Unit Tests (Vitest)               │  ~300+ tests
          │   Validation schemas, utilities, hooks   │
          └─────────────────────────────────────────┘
```

---

### 3.2 Functional QA Test Cases

**Critical Path Test Scenarios (Playwright E2E):**

```typescript
// tests/e2e/inquiry-submission.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Inquiry Form — Critical Path', () => {
  test('Guest can submit a complete reservation inquiry', async ({ page }) => {
    await page.goto('/hotels/bestone-aspen/reserve');

    // Verify property is pre-selected
    await expect(page.getByTestId('selected-property')).toHaveText('Bestone Aspen');

    // Fill form
    await page.fill('[name="guest.firstName"]', 'Alexandra');
    await page.fill('[name="guest.lastName"]', 'Whitmore');
    await page.fill('[name="guest.email"]', 'awhitmore@example.com');
    await page.selectOption('[name="guest.country"]', 'US');
    await page.fill('[name="stayDetails.checkInDate"]', '2025-03-15');
    await page.fill('[name="stayDetails.checkOutDate"]', '2025-03-22');
    await page.fill('[name="stayDetails.adults"]', '2');

    // Accept GDPR consent
    await page.check('[name="compliance.gdprConsent"]');

    // Wait minimum time (simulate human behavior)
    await page.waitForTimeout(6000);

    // Submit
    await page.click('[data-testid="submit-inquiry"]');

    // Verify confirmation
    await expect(page.getByTestId('confirmation-reference')).toBeVisible();
    await expect(page.getByTestId('confirmation-reference')).toHaveText(/^BES-\d{4}-\d{6}$/);

    // Verify no IBE redirect occurs
    await expect(page.url()).not.toContain('booking');
    await expect(page.url()).not.toContain('ibe');
    await expect(page.url()).not.toContain('reservation');
  });

  test('Bot detection rejects rapid form submission', async ({ page }) => {
    await page.goto('/reserve');

    // Fill form instantly (bot simulation)
    await page.evaluate(() => {
      (window as any).__formStartTime = Date.now() - 2000; // Only 2 seconds
    });

    await page.fill('[name="guest.email"]', 'bot@example.com');
    await page.check('[name="compliance.gdprConsent"]');
    await page.click('[data-testid="submit-inquiry"]');

    // Bot should still get a "success" response (honeypot behavior)
    // But verify no real DB record was created
    await expect(page.getByTestId('confirmation-reference')).toBeVisible();
    // Backend verification via admin API would confirm no real record
  });

  test('Honeypot field rejects bot submissions', async ({ page }) => {
    await page.goto('/reserve');
    await page.evaluate(() => {
      const hp = document.querySelector('[name="_hp"]') as HTMLInputElement;
      if (hp) hp.value = 'I am a bot';
    });
    await page.fill('[name="guest.email"]', 'bot@example.com');
    await page.check('[name="compliance.gdprConsent"]');
    await page.click('[data-testid="submit-inquiry"]');

    // Should receive success but no real record created
    await expect(page.getByTestId('confirmation-reference')).toBeVisible();
  });

  test('GDPR consent required for submission', async ({ page }) => {
    await page.goto('/reserve');
    await page.fill('[name="guest.firstName"]', 'Test');
    await page.fill('[name="guest.email"]', 'test@example.com');

    // Don't check GDPR consent
    await page.click('[data-testid="submit-inquiry"]');

    // Should show validation error
    await expect(page.getByTestId('gdpr-error')).toBeVisible();
    await expect(page.getByTestId('gdpr-error')).toContainText('consent is required');
  });

  test('Rate limiting prevents more than 5 submissions per hour', async ({ page }) => {
    // Submit 5 inquiries
    for (let i = 0; i < 5; i++) {
      await page.goto('/reserve');
      // ... fill and submit
    }

    // 6th submission should be rate limited
    await page.goto('/reserve');
    // ... fill and submit
    await expect(page.getByTestId('rate-limit-message')).toBeVisible();
  });
});

test.describe('Property Visual Identity', () => {
  test('Each property page loads with correct brand colors', async ({ page }) => {
    const properties = [
      { slug: 'bestone-aspen', primaryColor: '#1A1A2E' },
      { slug: 'bestone-charleston', primaryColor: '#2C5F2E' },
      { slug: 'bestone-napa', primaryColor: '#722F37' },
    ];

    for (const property of properties) {
      await page.goto(`/hotels/${property.slug}`);

      const primaryColor = await page.evaluate(() => {
        return getComputedStyle(document.documentElement)
          .getPropertyValue('--color-primary')
          .trim();
      });

      expect(primaryColor).toBe(property.primaryColor);
    }
  });
});
```

---

### 3.3 Performance Stress Testing

**Tools:** k6 (load testing), Lighthouse CI, WebPageTest

```javascript
// tests/performance/load-test.js
// k6 load test simulating luxury traffic spike (e.g., press coverage event)

import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

const inquiryFailRate = new Rate('inquiry_failure_rate');
const pageLoadTime = new Trend('page_load_time');

export const options = {
  stages: [
    { duration: '2m', target: 50 }, // Ramp up to 50 concurrent users
    { duration: '5m', target: 200 }, // Spike to 200 concurrent users (press event simulation)
    { duration: '5m', target: 200 }, // Sustain peak load
    { duration: '2m', target: 50 }, // Scale down
    { duration: '1m', target: 0 }, // Full ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'], // 95th percentile under 2 seconds
    http_req_failed: ['rate<0.01'], // Less than 1% error rate
    inquiry_failure_rate: ['rate<0.005'], // Less than 0.5% inquiry failure rate
    page_load_time: ['p(99)<3000'], // 99th percentile page load under 3 seconds
  },
};

export default function () {
  // 1. Homepage load
  const homeRes = http.get('https://staging.bestone.com/');
  check(homeRes, { 'homepage status 200': (r) => r.status === 200 });
  pageLoadTime.add(homeRes.timings.duration);
  sleep(2);

  // 2. Property page load
  const propertyRes = http.get('https://staging.bestone.com/hotels/bestone-aspen');
  check(propertyRes, { 'property page status 200': (r) => r.status === 200 });
  sleep(3);

  // 3. Inquiry submission
  const inquiryPayload = JSON.stringify({
    propertyId: 'uuid-aspen-property',
    guest: {
      firstName: 'Load',
      lastName: 'Test',
      email: `load-test-${Date.now()}@example.com`,
      country: 'US',
      preferredContact: 'email',
    },
    stayDetails: {
      checkInDate: '2025-06-01',
      checkOutDate: '2025-06-07',
      adults: 2,
      children: 0,
    },
    _hp: '',
    _formStartTime: Date.now() - 30000,
    attribution: { sessionId: `k6-${Date.now()}` },
    compliance: { gdprConsent: true, marketingOptIn: false },
  });

  const inquiryRes = http.post('https://staging.bestone.com/api/inquiries', inquiryPayload, {
    headers: { 'Content-Type': 'application/json' },
  });

  inquiryFailRate.add(inquiryRes.status !== 201);
  check(inquiryRes, {
    'inquiry created': (r) => r.status === 201,
    'reference number returned': (r) => JSON.parse(r.body).referenceNumber?.startsWith('BES-'),
  });

  sleep(5);
}
```

**Acceptance Thresholds for Launch:**

- All Core Web Vitals in "Good" range on WebPageTest (Cable + Mobile 4G)
- k6 load test passes all thresholds at 200 concurrent users
- Database connection pool does not saturate under peak load (monitor via Prisma metrics)
- API p99 response time < 800ms under full load
- Zero 5xx errors during sustained 200-user load test

---

### 3.4 Penetration Testing — Lead Capture Focus

**Scope:** The `/api/inquiries` endpoint, admin dashboard authentication, Sanity webhook endpoint, and all form surfaces.

**Testing Protocol:**

```
OWASP Top 10 Assessment:
├── A01: Broken Access Control
│   ├── Test: Access admin dashboard without authentication → expect 401
│   ├── Test: Access Property B inquiries while authenticated as Property A manager → expect 403
│   └── Test: Modify inquiry status via direct API call without admin auth → expect 401
│
├── A02: Cryptographic Failures
│   ├── Test: Inspect database directly for plaintext PII → expect encrypted bytes only
│   ├── Test: Intercept network traffic for TLS downgrade → expect TLS 1.3 enforcement
│   └── Test: Access backup files for plaintext credentials → expect encrypted backups
│
├── A03: Injection
│   ├── Test: SQL injection via form fields → expect Prisma parameterization prevents all
│   ├── Test: NoSQL injection via JSON body → expect Zod validation blocks malformed input
│   └── Test: Script injection in specialRequests field → expect DOMPurify + CSP blocks
│
├── A05: Security Misconfiguration
│   ├── Test: Access /.env, /api/debug, /admin without auth → expect 404/401
│   ├── Test: Verify all response headers (CSP, HSTS, X-Frame-Options) → expect correct values
│   └── Test: Enumerate API endpoints via common paths → expect no unintended exposure
│
├── A07: Authentication Failures
│   ├── Test: Brute force admin login → expect lockout after 5 failed attempts
│   ├── Test: Session fixation attack → expect session regeneration on login
│   └── Test: Bypass MFA via token reuse → expect time-based OTP enforcement
│
└── A08: Software & Data Integrity
    ├── Test: Tamper with Sanity webhook payload → expect HMAC validation rejection
    ├── Test: Inject malicious content via CMS → expect CSP + sanitization
    └── Test: Tamper with form submission referenceNumber → expect server-side generation

Deliverable: Formal penetration test report with CVSS scores for all findings.
Required: Zero Critical (CVSS 9.0+) or High (CVSS 7.0+) findings before launch sign-off.
```

---

### 3.5 Accessibility Audit (WCAG 2.1 AA)

```
Automated Testing (axe-core, integrated into Playwright):
├── Color contrast ratios (minimum 4.5:1 for normal text, 3:1 for large text)
│   └── Critical: Per-property accent colors MUST be tested against their backgrounds
├── Alt text on all meaningful images
├── Form labels properly associated with inputs
├── Keyboard navigation through entire site without mouse
├── Focus indicators visible on all interactive elements
└── ARIA landmarks on all major page regions

Manual Testing:
├── Screen reader testing: NVDA (Windows), VoiceOver (macOS + iOS), TalkBack (Android)
├── Keyboard-only navigation: Full inquiry completion without mouse
├── Zoom to 200% without horizontal scroll
├── Prefers-reduced-motion compliance for all animations
└── High contrast mode compatibility

Acceptance Criteria:
├── Zero automated axe-core violations at "critical" or "serious" level
├── WCAG 2.1 AA compliance across all primary user journeys
└── Third-party accessibility audit report issued (recommended: Deque Systems)
```

---

### 3.6 Luxury Brand Alignment QA

**This is a non-negotiable quality gate unique to luxury hospitality that engineering QA alone cannot address:**

```
Brand Alignment Checklist — Reviewed by Creative Director & Brand Leadership:

Typography & Visual Hierarchy:
├── Heading hierarchy consistent across all properties (H1→H6 sizing and weight)
├── Font rendering in all target browsers at all viewport sizes
├── Letter spacing and line height consistent with brand guidelines
├── No orphaned words on heading elements at any common viewport width
└── Pull quotes and editorial callouts match brand voice standards

Imagery Standards:
├── No images served below 72dpi for print-quality appearance on retina displays
├── All hero images professionally retouched and color-graded consistently
├── Image cropping via Cloudinary hotspot correctly preserves subject matter
├── Video autoplay respects user motion preferences without brand sacrifice
└── No default browser image placeholder visible on any page load

Copy & Tone:
├── All property descriptions reviewed by brand copywriter (not just CMS editors)
├── Error messages written in brand-appropriate tone (e.g., "We couldn't process your request. Our team is available to assist at reservations@bestone.com")
├── Form field placeholder text matches brand voice (e.g., "Your arrival date" not "Check-in Date")
├── Legal disclaimer text formatted elegantly, not as an afterthought
└── Confirmation email copy reviewed by brand team — templates to match transactional standards

Micro-interactions & Animation:
├── All transitions use ease-out or custom cubic-bezier curves befitting luxury pacing
├── No abrupt or mechanical animations visible to end user
├── Loading states are elegant (skeleton screens with brand color, not generic spinners)
├── Form validation messages appear gracefully (no jarring red error states)
└── Page transitions reviewed at all breakpoints on real devices

Device & Browser Matrix:
├── Chrome, Safari, Firefox, Edge — latest 2 versions — Desktop and Mobile
├── Safari iOS 16+ on iPhone 14, 15 series (luxury target device)
├── Chrome Android on Samsung Galaxy S23 series
├── iPadOS Safari (landscape and portrait)
└── Windows High DPI display rendering (Surface Pro, Dell XPS)
```

---

### Key Milestones & Deliverables — Phase 3

- [ ] **D3.1** — Full test suite passing in CI (Unit + Integration + E2E) with ≥85% coverage on critical paths
- [ ] **D3.2** — k6 Load Test Report — pass all thresholds at 200 concurrent users
- [ ] **D3.3** — Penetration Test Report — zero Critical/High findings
- [ ] **D3.4** — WCAG 2.1 AA Audit Report — zero critical/serious axe violations
- [ ] **D3.5** — Lighthouse CI report across all primary routes — all metrics in "Good"
- [ ] **D3.6** — Brand Alignment QA Checklist — signed off by Creative Director
- [ ] **D3.7** — Security headers verification report (securityheaders.com — A+ rating)
- [ ] **D3.8** — Cross-browser matrix test results documentation
- [ ] **D3.9** — All P0/P1 bugs resolved; P2 bugs backlogged with accepted risk statement
- [ ] **D3.10** — Launch Readiness Report — consolidated pass/fail against all acceptance criteria

---

### Estimated Timeline — Phase 3

**Duration: 4 Weeks (Weeks 15–18)**

- Week 15: Functional QA, E2E test completion, initial accessibility scan
- Week 16: Performance stress testing, security pen test (external vendor)
- Week 17: Brand alignment review, bug fixing sprint
- Week 18: Regression testing, pen test findings remediation, Launch Readiness Report

---

### Critical Dependencies & Risks — Phase 3

| Risk                                                                       | Severity | Likelihood | Mitigation                                                                                      |
| -------------------------------------------------------------------------- | -------- | ---------- | ----------------------------------------------------------------------------------------------- |
| Critical security vulnerability discovered requiring architectural change  | Critical | Low        | Maintain 2-week buffer in overall timeline; architect on standby for emergency remediation      |
| Performance targets not met due to third-party script bloat                | High     | Medium     | Audit all third-party scripts in Week 15; eliminate or defer any non-essential scripts          |
| Brand alignment QA reveals major design inconsistencies requiring redesign | High     | Medium     | Mid-Phase 2 brand alignment checkpoint at Sprint 3 reduces this risk significantly              |
| WCAG failures require significant form/UI redesign                         | Medium   | Low        | Accessibility review at component level in Phase 2 Sprint 1 reduces this risk                   |
| Pen test vendor unavailability at required timeline                        | Medium   | Medium     | Engage pen test vendor at Phase 2 Sprint 3 (6 weeks before needed); obtain booking confirmation |

---

### Required Team Roles — Phase 3

| Role                            | Allocation                | Responsibility                                       |
| ------------------------------- | ------------------------- | ---------------------------------------------------- |
| Senior QA Engineer              | 100%                      | Test plan execution, defect management, regression   |
| Junior QA Engineer              | 100%                      | Manual testing, cross-browser matrix, device testing |
| Performance Engineer            | 100%                      | Stress tests, Lighthouse optimization, CDN tuning    |
| External Pen Test Team          | 100% (contracted 2 weeks) | Full security assessment, report delivery            |
| Accessibility Specialist        | 50%                       | WCAG audit, screen reader testing                    |
| Creative Director (Client-side) | 50%                       | Brand alignment review, copy sign-off                |
| Senior Frontend Engineer        | 50%                       | Bug fixes, performance tuning                        |
| Senior Backend Engineer         | 50%                       | Security finding remediation, API optimization       |
| Senior Project Manager          | 100%                      | QA coordination, bug triage, launch readiness        |

---

---

## Phase 4: Deployment & Launch Strategy

### Overview

The deployment strategy for Bestone Hotel's platform is engineered for zero business disruption, global performance from Day 1, and a controlled brand experience rollout. Given the luxury context, there is zero tolerance for downtime, broken experiences, or a chaotic "big bang" launch.

---

### 4.1 CDN & Global Performance Architecture

**Multi-Layer Caching Strategy:**

```
Request Journey for a Property Page:
─────────────────────────────────────────────────────────────────────────────

User in Chicago → Vercel Edge (Chicago PoP)
                           │
              ┌────────────▼────────────┐
              │  LAYER 1: BROWSER CACHE  │
              │  Cache-Control: max-age=  │
              │  300, stale-while-       │
              │  revalidate=86400        │
              └────────────┬────────────┘
                           │ MISS?
              ┌────────────▼────────────┐
              │  LAYER 2: VERCEL EDGE   │
              │  CDN CACHE (Global PoP) │
              │  x-vercel-cache: HIT    │
              │  TTL: 60s (ISR window)  │
              └────────────┬────────────┘
                           │ MISS?
              ┌────────────▼────────────┐
              │  LAYER 3: ISR/SSG       │
              │  Pre-rendered HTML      │
              │  Served from Vercel     │
              │  Function (edge region) │
              └────────────┬────────────┘
                           │ MISS?
              ┌────────────▼────────────┐
              │  LAYER 4: SANITY CDN    │
              │  GROQ query results     │
              │  Cached at Sanity API   │
              │  CDN layer (1hr TTL)    │
              └─────────────────────────┘

Static Assets (images, fonts, JS, CSS):
User → Cloudflare CDN → Vercel Edge → Origin (never for cached assets)
     └─ avg delivery: 12-25ms from any major US city
```

**Cache Configuration:**

```typescript
// Next.js route segment config for each page type

// Static editorial pages (About, Press, Careers)
export const revalidate = 3600  // 1 hour ISR

// Property landing pages — near-real-time CMS updates
export const revalidate = 60    // 60 second ISR

// Room detail pages
export const revalidate = 120   // 2 minute ISR

// Homepage — business-critical; allow rapid CMS updates
export const revalidate = 30    // 30 second ISR

// API routes — no caching
// All /api/* routes: Cache-Control: no-store, no-cache, must-revalidate

// Response headers for static asset serving
// Set via next.config.js headers()
{
  source: '/:all*(svg|jpg|jpeg|png|gif|ico|webp|avif)',
  headers: [
    { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
  ]
}
{
  source: '/_next/static/:path*',
  headers: [
    { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
  ]
}
```

**Cloudflare Configuration (in front of Vercel):**

```
DNS: bestone.com → Cloudflare (Proxied/Orange Cloud)
Cloudflare → Vercel deployment URL

Cloudflare Settings:
├── SSL/TLS: Full (Strict) — end-to-end encryption
├── HSTS: Max-age 31536000, includeSubdomains, preload
├── HTTP/3 (QUIC): Enabled — significant mobile performance gain
├── Brotli compression: Enabled
├── Minify: HTML, CSS, JS (Cloudflare-level)
├── Rocket Loader: Disabled (conflicts with Next.js)
├── Early Hints: Enabled (103 Early Hints for critical preloads)
├── Cache Rules:
│   ├── bypass cache: *.bestone.com/api/* (never cache API)
│   ├── bypass cache: *.bestone.com/admin/* (never cache admin)
│   ├── cache everything: *.bestone.com/_next/static/* (immutable)
│   └── cache (respect origin): All other routes
├── WAF Rules:
│   ├── Block: Known malicious IPs (Cloudflare managed list)
│   ├── Challenge: High threat score IPs accessing /api/*
│   ├── Rate limit: /api/inquiries → 10 req/min per IP
│   └── Block: Requests with SQLi/XSS patterns in query params
└── Workers: None in Phase 1 (reserved for geo-routing in Phase 2)
```

---

### 4.2 Deployment Pipeline

```yaml
# .github/workflows/deploy-production.yml

name: Production Deployment

on:
  workflow_dispatch:
    inputs:
      deployment_reason:
        description: 'Reason for deployment (required)'
        required: true
      skip_smoke_tests:
        description: 'Skip smoke tests after deployment'
        type: boolean
        default: false

jobs:
  pre-deployment-checks:
    runs-on: ubuntu-latest
    steps:
      - name: Verify all QA gates passed
        run: |
          # Check that the latest QA gate issue is closed in Linear/GitHub
          echo "Manual verification: QA gate sign-off required"

      - name: Run final type check
        run: pnpm type-check

      - name: Run full test suite
        run: pnpm test:ci

      - name: Check bundle size budget
        run: pnpm bundlesize
        # Fails if any JS bundle exceeds defined budget (e.g., 150kb per page)

  database-migration:
    needs: pre-deployment-checks
    runs-on: ubuntu-latest
    environment: production
    steps:
      - name: Run Prisma migrations
        run: |
          # Migrations run BEFORE new code deploys
          # Ensures backward compatibility (never breaking changes)
          pnpm prisma migrate deploy
        env:
          DATABASE_URL: ${{ secrets.PROD_DATABASE_URL }}

  deploy-to-vercel:
    needs: database-migration
    runs-on: ubuntu-latest
    environment: production
    steps:
      - name: Deploy to Vercel Production
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
        # Vercel performs zero-downtime atomic deployment:
        # New build is prepared in parallel
        # Traffic switches atomically on successful build
        # Previous build remains available for instant rollback

  smoke-tests:
    needs: deploy-to-vercel
    if: ${{ !inputs.skip_smoke_tests }}
    runs-on: ubuntu-latest
    steps:
      - name: Run production smoke tests
        run: pnpm playwright test --grep "@smoke" --project=chromium
        # Smoke tests verify:
        # ✓ Homepage returns 200
        # ✓ At least one property page loads correctly
        # ✓ Inquiry form is accessible and submittable
        # ✓ Admin login page accessible
        # ✓ All critical API health checks pass

  notify-team:
    needs: smoke-tests
    runs-on: ubuntu-latest
    steps:
      - name: Notify Slack
        run: |
          curl -X POST ${{ secrets.SLACK_WEBHOOK }} \
          -d '{"text":"✅ Bestone Platform deployed to production. Smoke tests passed. Deployment by: ${{ github.actor }}"}'
```

---

### 4.3 Zero-Downtime Deployment Architecture

**Vercel Atomic Deployments:**

- Each `git push` to main generates an immutable deployment artifact
- Production traffic switches atomically to new deployment only after successful build
- Previous deployment URL remains accessible for instant rollback (`vercel rollback` command restores traffic in < 30 seconds)
- No server restart, no request drop, no 502 window

**Database Migration Safety Protocol:**

```
Phase A (Before new code):
├── Run only additive migrations (ADD COLUMN, CREATE INDEX, CREATE TABLE)
├── New columns must have DEFAULT values or be NULLABLE
└── New code must handle BOTH old and new schema (backward compatible)

Phase B (Deploy new code):
└── Atomic switch — new code reads new columns, old columns remain

Phase C (After stabilization — 1 week):
└── Run cleanup migrations (DROP old columns, DROP old indexes)
└── Only after confirming no rollback needed

NEVER in a single deployment:
├── DROP COLUMN used by current production code
├── RENAME COLUMN without alias
└── Change column type without migration safety net
```

---

### 4.4 Launch Runbook

**T-72 Hours:**

- [ ] Final content entry and proofing completed in Sanity production workspace
- [ ] All property photography uploaded and approved in Cloudinary production
- [ ] DNS TTL reduced to 300 seconds (5 min) to allow rapid propagation during cutover
- [ ] Production database fully seeded with property records
- [ ] Admin dashboard users created and credentials distributed via 1Password
- [ ] Postmark email templates verified in production with real email send test
- [ ] Datadog synthetic monitors configured for all critical pages
- [ ] PagerDuty on-call rotation set for launch week

**T-24 Hours:**

- [ ] Staging environment frozen — no further changes
- [ ] Production deployment initiated
- [ ] Full smoke test suite run against production URL
- [ ] Cloudflare cache purged after deployment
- [ ] Google Search Console property verified
- [ ] Sitemap.xml submitted to Google Search Console
- [ ] Security headers verified via securityheaders.com
- [ ] SSL certificate validity confirmed (auto-renewed via Let's Encrypt on Vercel)

**T-0 (Launch Moment):**

- [ ] DNS A/CNAME record updated from old site to Cloudflare → Vercel
- [ ] Monitor DNS propagation via dnspropagation.net
- [ ] Monitor Datadog real-time dashboard for error rates and response times
- [ ] Verify Google Analytics receiving traffic
- [ ] Monitor Sentry for any new error events in first 30 minutes
- [ ] Leadership notification sent (Slack + email)

**T+2 Hours (Post-Launch Validation):**

- [ ] Complete end-to-end inquiry submission on production with real email confirmation
- [ ] Verify inquiry appears in admin dashboard
- [ ] Verify reservations team received notification email
- [ ] Run Lighthouse on production URLs and document scores
- [ ] Confirm all Cloudflare cache rules functioning correctly (`CF-Cache-Status: HIT`)

**Rollback Protocol (if P0 issue discovered):**

```bash
# Immediate rollback — 30 seconds
vercel rollback [previous-deployment-url]

# Database rollback (if migration caused issue)
pnpm prisma migrate resolve --rolled-back [migration-name]
# Then redeploy previous code

# DNS rollback (if needed)
# Repoint DNS to old server — TTL is 300s, propagates within 5-10 minutes
```

---

### Key Milestones & Deliverables — Phase 4

- [ ] **D4.1** — Cloudflare WAF and CDN configuration documented and tested
- [ ] **D4.2** — Production deployment pipeline validated (dry run on staging)
- [ ] **D4.3** — Launch Runbook completed and signed off by PM and Technical Lead
- [ ] **D4.4** — All production secrets loaded into Vercel Environment Variables + Doppler
- [ ] **D4.5** — Datadog synthetic monitors active for all 10+ critical routes
- [ ] **D4.6** — PagerDuty alert routing configured with on-call schedule
- [ ] **D4.7** — Production smoke test suite passing (100% pass rate required)
- [ ] **D4.8** — LIVE: bestone.com resolving and serving correct content globally
- [ ] **D4.9** — Post-launch validation report signed off within 4 hours of go-live
- [ ] **D4.10** — Sitemap submitted, Search Console verified, Analytics confirmed live

---

### Estimated Timeline — Phase 4

**Duration: 2 Weeks (Weeks 19–20)**

- Week 19: Production environment setup, pipeline validation, pre-launch content finalization
- Week 20: Launch execution, monitoring, post-launch validation, stabilization

---

### Critical Dependencies & Risks — Phase 4

| Risk                                                             | Severity | Likelihood | Mitigation                                                                                |
| ---------------------------------------------------------------- | -------- | ---------- | ----------------------------------------------------------------------------------------- |
| DNS propagation delay causing extended brand site unavailability | High     | Low        | Pre-reduce TTL 72h before launch; use Cloudflare Anycast for near-instant propagation     |
| Production database migration failure mid-deployment             | Critical | Low        | Strict additive-only migration policy; test on production-identical staging DB first      |
| Cloudflare caching serving stale content immediately post-launch | Medium   | Medium     | Automated cache purge in deployment pipeline; spot-check with `curl -I` for cache headers |
| Traffic spike from press announcement exceeds capacity           | High     | Medium     | Vercel auto-scales serverless functions; pre-warm CDN cache by crawling critical pages    |
| Critical bug discovered post-launch during prime hours           | High     | Low        | `vercel rollback` restores in <30 seconds; P0 on-call protocol active during launch week  |

---

### Required Team Roles — Phase 4

| Role                             | Allocation | Responsibility                                                  |
| -------------------------------- | ---------- | --------------------------------------------------------------- |
| DevOps / Infrastructure Engineer | 100%       | Deployment pipeline, Cloudflare config, monitoring              |
| Senior Backend Engineer          | 100%       | Database migrations, API validation, rollback readiness         |
| Senior Frontend Engineer         | 100%       | Frontend validation, cache behavior, performance confirmation   |
| Senior Project Manager           | 100%       | Runbook execution, stakeholder communication, go/no-go decision |
| QA Engineer                      | 100%       | Smoke test execution, post-launch validation                    |
| Creative Director (Client-side)  | 25%        | Visual sign-off on live site                                    |

---

---

## Phase 5: Post-Launch Maintenance & Scaling

### Overview

The platform enters a structured post-launch phase designed to optimize based on real user data, maintain security standards, support the content team, and methodically build the technical runway for IBE integration. This phase is ongoing but structured into defined cycles.

---

### 5.1 Ongoing Maintenance Cadences

**Weekly:**

- Dependency security scan review (Dependabot PRs triaged and applied)
- Error rate review in Sentry (any new recurring errors investigated)
- Core Web Vitals monitoring review (Datadog RUM dashboard)
- Inquiry volume and conversion metrics review with reservations team
- Content team support (CMS training, content publishing assistance)

**Monthly:**

- Full Lighthouse audit across all primary routes
- Database performance review (slow query log analysis, index health)
- Security patch application window (planned maintenance, not emergency)
- Admin user access audit (revoke inactive accounts, review role assignments)
- Cloudinary storage and bandwidth usage review
- Postmark email deliverability report review

**Quarterly:**

- Dependency major version upgrades (Next.js, Prisma, React — tested in staging)
- SSL certificate health check (auto-renewed but manually verified)
- GDPR compliance review — purge records that have hit data retention expiry
- Performance benchmark comparison vs. Phase 3 baseline
- Load test re-run to validate capacity for seasonal peaks (holiday inquiry surge)
- Disaster recovery drill (simulate DB failure; verify backup restore procedure)

---

### 5.2 Analytics & Conversion Optimization

**Metrics Dashboard — KPIs to Track Post-Launch:**

```
Brand Engagement Metrics:
├── Sessions per property page (identify high/low traffic properties)
├── Time on page per property (indicator of storytelling effectiveness)
├── Scroll depth on property landing pages (are visitors reaching inquiry CTA?)
├── Gallery interaction rate (% of visitors who engage with room galleries)
└── Story article engagement (time on page, scroll completion)

Inquiry Funnel Metrics:
├── Inquiry form initiation rate (% of property page visitors who start form)
├── Form completion rate (% who start vs. submit — identifies friction points)
├── Inquiry abandonment rate by step (identifies specific field drop-off)
├── Inquiries per property (volume distribution)
├── Inquiry quality score (budget indicator distribution, nights, party size)
└── Conversion rate: inquiry → confirmed reservation (tracked manually by reservations team)

Technical Health Metrics:
├── Core Web Vitals (LCP, CLS, INP) via Datadog RUM — all properties daily
├── API error rate — target < 0.1%
├── API p95 response time — target < 500ms
├── CDN hit rate — target > 95%
└── Uptime — target 99.95% (< 4.4 hours downtime per year)
```

---

### 5.3 IBE Integration Technical Runway

**Strategic Context:** This is the most architecturally sensitive aspect of the roadmap. Every decision made in Phases 1–4 was made with IBE integration as a future requirement. The following documents the exact technical steps required to activate IBE connectivity — designed to be a feature addition, not a platform rewrite.

#### IBE Integration Architecture (Future State)

```
Phase 1 (Current):             Phase 2+ (IBE-enabled):
─────────────────              ──────────────────────

User visits Room Page      →   User visits Room Page
       │                              │
       ▼                              ▼
"Inquire Now" CTA          →   "Check Availability" CTA
       │                              │
       ▼                              ▼
Inquiry Form               →   IBE Widget OR Redirect
       │                       ├── Option A: Embedded IBE (iframe/widget)
       ▼                       ├── Option B: Redirect to IBE subdomain (book.bestone.com)
PostgreSQL DB              →   └── Option C: Custom booking UI consuming IBE API
(inquiry records)                     │
                                      ▼
                               IBE API (SynXis, Cloudbeds,
                               Mews, Opera Cloud, etc.)
                                      │
                                      ▼
                               Live Rate + Availability Data
                               → Booking Confirmation
                               → PMS (Property Management System)
```

#### Technical Steps to Enable IBE (Phase 2 Roadmap Preview)

**Step 1: IBE Vendor Selection & API Evaluation (4–6 weeks)**

```
Evaluation Criteria:
├── API completeness (rates, availability, packages, add-ons, promotions)
├── Webhook support (real-time rate change notifications)
├── Authentication method (OAuth 2.0, API key, HMAC)
├── Rate limiting and SLA guarantees
├── Sandbox/test environment quality
├── White-label capability (can it match Bestone's brand standards?)
├── Price (per booking fee vs. monthly SaaS)
└── Existing property integrations (PMS compatibility per property)

Shortlist for evaluation:
- Siteminder (distribution focus)
- SynXis (Sabre — luxury market leader)
- Mews (modern API, strong developer experience)
- Cloudbeds (mid-market but strong API)
- Oracle OPERA Cloud (enterprise PMS + distribution)
```

**Step 2: Data Model Activation (1 sprint)**

```typescript
// The ibeRoomTypeCode field already exists in Sanity and PostgreSQL Room schema
// Step 2 simply populates these fields with real IBE room type codes

// In Sanity CMS:
// Each room document already has ibeRoomTypeCode field — editor populates from IBE setup sheet

// In PostgreSQL, add IBE configuration table:
model IBEConfiguration {
  id              String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  property        Property @relation(fields: [propertyId], references: [id])
  propertyId      String   @db.Uuid @unique
  ibeVendor       String   // "synxis" | "mews" | "cloudbeds" | etc.
  ibePropertyId   String   // Property code in IBE system
  ibeApiEndpoint  String   // IBE API base URL for this property
  // Credentials stored in secret manager, NOT in database
  isActive        Boolean  @default(false)    // Feature flag — activate per property
  goLiveAt        DateTime?

  @@map("ibe_configurations")
}
```

**Step 3: Availability API Layer (2 sprints)**

```typescript
// New API route: /api/availability
// Proxies availability queries to IBE, adds caching layer
// apps/web/app/api/availability/route.ts

export async function GET(request: NextRequest) {
  const { propertyId, checkIn, checkOut, adults, children } = parseAvailabilityParams(request);

  // Check IBE config exists and is active for this property
  const ibeConfig = await prisma.iBEConfiguration.findUnique({
    where: { propertyId, isActive: true },
  });

  if (!ibeConfig) {
    // Graceful degradation — fall back to inquiry form
    return NextResponse.json({ mode: 'inquiry', ibeActive: false }, { status: 200 });
  }

  // Cache availability results (30-second TTL via Redis/Vercel KV)
  const cacheKey = `availability:${propertyId}:${checkIn}:${checkOut}:${adults}:${children}`;
  const cached = await kv.get(cacheKey);
  if (cached) return NextResponse.json(cached);

  // Proxy to IBE API (vendor-specific adapter pattern)
  const ibeAdapter = getIBEAdapter(ibeConfig.ibeVendor);
  const availability = await ibeAdapter.getAvailability({
    propertyId: ibeConfig.ibePropertyId,
    checkIn,
    checkOut,
    adults,
    children,
    apiEndpoint: ibeConfig.ibeApiEndpoint,
  });

  await kv.set(cacheKey, availability, { ex: 30 });

  return NextResponse.json(availability);
}

// IBE Adapter Pattern — isolates vendor-specific API differences
// Each IBE vendor gets its own adapter implementing a shared interface
interface IBEAdapter {
  getAvailability(params: AvailabilityParams): Promise<AvailabilityResponse>;
  getRates(params: RateParams): Promise<RateResponse>;
  createReservation(params: ReservationParams): Promise<ReservationConfirmation>;
  cancelReservation(reservationId: string): Promise<CancellationResponse>;
}
```

**Step 4: Frontend Booking UI Integration (3 sprints)**

```typescript
// Strategy: Feature-flagged UI that switches between inquiry and booking mode
// Controlled per-property via IBE configuration

// apps/web/components/property/ReservationCTA.tsx

export async function ReservationCTA({ propertyId, roomId }: CTAProps) {
  const ibeConfig = await getIBEConfigForProperty(propertyId)

  if (!ibeConfig?.isActive) {
    // Phase 1 mode — render inquiry form CTA
    return <InquiryFormCTA propertyId={propertyId} roomId={roomId} />
  }

  // Phase 2+ mode — render booking widget
  return <BookingAvailabilityWidget
    propertyId={propertyId}
    roomId={roomId}
    ibeVendor={ibeConfig.ibeVendor}
  />
}
```

**Step 5: Parallel Running Period (4 weeks)**

```
During IBE go-live per property:
├── Run IBE booking and manual inquiry form simultaneously (both options presented)
├── Monitor IBE booking conversion vs. manual inquiry conversion
├── Capture and analyze any IBE booking failures — route to inquiry form as fallback
├── Train reservations team on dual workflow
└── After 4 weeks: Evaluate data, make sunset decision for manual inquiry form per property
```

**Step 6: Inquiry-to-Booking Bridge (2 sprints)**

```
For the transition period:
├── Existing inquiry records tagged with crmRecordId from CRM integration
├── Reservations team can convert an inquiry directly to an IBE booking from admin dashboard
├── Inquiry record status updates to "converted" with IBE confirmation number stored
└── Historical inquiry data preserved as lead history even after IBE activation
```

---

### 5.4 Scaling Architecture for Traffic Growth

**Horizontal Scaling Readiness:**

- **Vercel:** Auto-scales serverless functions — no action required for traffic spikes
- **PostgreSQL:** Connection pooling via PgBouncer (already configured in Phase 1); scale read replicas when inquiry volume exceeds 10,000/month
- **Sanity:** CDN-cached GROQ responses — scales linearly with plan upgrade
- **Cloudinary:** CDN-served — auto-scales with usage

**When to scale specific infrastructure:**

```
Trigger Thresholds for Scaling Actions:

Database:
├── Add read replica when: DB CPU > 60% sustained OR >10k inquiries/month
├── Upgrade instance class when: Connection pool saturation > 70%
└── Consider database sharding when: >100k inquiry records (likely 24+ months post-launch)

Caching:
├── Add Redis (Upstash/Vercel KV) when: ISR cache miss rate > 15% during peak hours
└── Implement full-page edge caching when: API response times increase under load

Email:
├── Switch from Postmark to dedicated IP when: >10k transactional emails/month
└── Implement email queuing (Inngest/BullMQ) when: email send latency causes form timeout

Search (Phase 2):
└── Activate Algolia (already scoped) when: >20 properties or when guests request property search
```

---

### Key Milestones & Deliverables — Phase 5

- [ ] **D5.1** — Monthly maintenance log (living document, updated by DevOps each month)
- [ ] **D5.2** — Quarterly performance benchmark report (ongoing)
- [ ] **D5.3** — GDPR data retention automation script (auto-delete expired records)
- [ ] **D5.4** — IBE Integration Technical Specification Document (produced at Month 3 post-launch)
- [ ] **D5.5** — IBE Vendor Evaluation Report with scoring matrix (produced at Month 4)
- [ ] **D5.6** — IBE Integration Development Sprint Plan (produced at Month 5)
- [ ] **D5.7** — Content team training documentation and CMS user guide
- [ ] **D5.8** — Runbook library (incident response, rollback, backup restore, CMS recovery)

---

### Estimated Timeline — Phase 5

**Duration: Ongoing (Month 5+), with IBE integration targeted for Month 6–9 post-launch**

| Timeframe              | Activity                                                                           |
| ---------------------- | ---------------------------------------------------------------------------------- |
| Months 1–2 post-launch | Stabilization, content optimization, analytics baseline establishment              |
| Month 3                | IBE vendor evaluation initiation, technical specification drafting                 |
| Month 4                | IBE vendor selection, contract signing, sandbox API access                         |
| Month 5                | IBE data model activation, adapter pattern development begins                      |
| Month 6–7              | Availability API layer + frontend booking UI development                           |
| Month 8                | Parallel running period, staff training                                            |
| Month 9                | Full IBE activation (property by property), Phase 1 inquiry form sunset evaluation |

---

### Critical Dependencies & Risks — Phase 5

| Risk                                                             | Severity | Likelihood | Mitigation                                                                              |
| ---------------------------------------------------------------- | -------- | ---------- | --------------------------------------------------------------------------------------- |
| IBE vendor API quality is poor / documentation inadequate        | High     | Medium     | Require sandbox API access and 2-week technical evaluation before contract signing      |
| IBE API rate limits throttle availability search at peak demand  | High     | Medium     | Implement aggressive 30-second caching + Vercel KV for availability responses           |
| Property PMS not compatible with selected IBE                    | High     | Medium     | PMS compatibility verified during vendor evaluation; this is a hard selection criterion |
| Staff resistance to transitioning from manual inquiry workflow   | Medium   | Medium     | Phase IBE rollout one property at a time; run parallel inquiry form during transition   |
| SEO impact from URL structure changes when IBE is added          | Medium   | Low        | All booking routes are NEW paths — existing property URLs remain unchanged              |
| Data retention compliance failure (GDPR records not auto-purged) | High     | Low        | Implement automated Prisma cron job for GDPR purge; quarterly manual audit              |

---

### Required Team Roles — Phase 5

| Role                                            | Allocation                     | Responsibility                                                 |
| ----------------------------------------------- | ------------------------------ | -------------------------------------------------------------- |
| Senior Backend Engineer                         | 50% (ongoing)                  | Maintenance, monitoring, IBE integration development           |
| Frontend Engineer                               | 25% (ongoing)                  | Content team support, bug fixes, IBE UI development            |
| DevOps Engineer                                 | 25% (ongoing)                  | Infrastructure monitoring, security patches, scaling           |
| Senior Project Manager                          | 25% (ongoing)                  | Vendor coordination, roadmap management, stakeholder reporting |
| IBE Integration Specialist (Phase 2 contractor) | 100% (Month 5–8)               | IBE API adapter development, PMS connectivity                  |
| QA Engineer                                     | 25% (ongoing), 75% (Month 7–8) | Regression testing, IBE integration testing                    |

---

---

## Consolidated Roadmap Summary Table

| Phase | Name                              | Duration | Weeks | Key Deliverables                                                                                                                                                                               | Primary Roles                                                                                                       | Key Dependencies                                                                                                                            |
| ----- | --------------------------------- | -------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **1** | Discovery & Architecture Design   | 4 weeks  | 1–4   | Brand discovery notes, data model spec, IA sitemap, system architecture ADR, security threat model, monorepo skeleton                                                                          | Architect, PM, UX Strategist, Security Engineer                                                                     | Stakeholder availability, brand asset readiness, privacy counsel engagement                                                                 |
| **2** | MVP / Phase 1 Development         | 10 weeks | 5–14  | Monorepo + all page routes, DB schema + migrations, Sanity CMS schemas, Design System (Storybook), Inquiry API + encryption, Admin dashboard, Cloudinary pipeline, staging environment live    | Lead FE (x1), Senior FE (x2), Senior BE, UI/UX Designer, CMS Architect, DevOps, PM                                  | Photography delivery by Sprint 3, GDPR consent sign-off by Sprint 1, brand approval gates per sprint                                        |
| **3** | Testing, QA & Security Audits     | 4 weeks  | 15–18 | Unit/Integration/E2E test suite, k6 Load Test Report, Penetration Test Report, WCAG 2.1 AA Audit, Lighthouse CI reports, Brand Alignment QA checklist, Launch Readiness Report                 | Senior QA, Junior QA, Performance Engineer, Pen Test team (contracted), Accessibility Specialist, Creative Director | Pen test vendor booked by Phase 2 Sprint 3; all P0/P1 bugs resolved before launch gate                                                      |
| **4** | Deployment & Launch Strategy      | 2 weeks  | 19–20 | Cloudflare WAF/CDN configured, production deployment pipeline, Launch Runbook, production smoke tests passing, bestone.com live with post-launch validation report                             | DevOps, Senior BE, Senior FE, PM, QA                                                                                | DNS TTL reduced T-72h, all production secrets loaded, content entry completed, reservations team trained                                    |
| **5** | Post-Launch Maintenance & Scaling | Ongoing  | 21+   | Monthly maintenance logs, quarterly benchmark reports, GDPR auto-purge automation, IBE vendor evaluation report (Month 4), IBE technical specification (Month 3), IBE integration (Months 5–8) | Senior BE (50%), FE (25%), DevOps (25%), PM (25%), IBE Integration Specialist (Month 5–8)                           | IBE vendor PMS compatibility, sandbox API access, staff training completion, Phase 1 baseline analytics established before IBE UX decisions |

---

### Total Project Timeline: 20 Weeks to Launch | IBE-Ready: Month 9 Post-Launch

```
GANTT OVERVIEW
──────────────────────────────────────────────────────────────────────────

Week:     1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 →

Phase 1:  ████████████████
          Discovery & Architecture

Phase 2:              ████████████████████████████████████████
                      MVP Development (5 Sprints)

Phase 3:                                          ████████████████
                                                  QA & Security

Phase 4:                                                      ████████
                                                              Deployment

Phase 5:                                                          ████████→
                                                              Ongoing + IBE
```

---

> **Final Note to Stakeholders:** This roadmap is designed to be a living contract between the engineering organization and brand leadership. Each Phase Gate requires explicit written sign-off before the subsequent phase begins. Scope changes submitted after a Phase Gate require formal change request documentation, timeline impact assessment, and executive approval. Adhering to this discipline is what separates a successful luxury digital platform launch from a perpetually delayed one.
