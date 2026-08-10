# Bestone Hotel — Phase 1 (MVP) Complete Feature Inventory

### All Features Included in the Initial Release

---

> **Scope Clarification:** This inventory documents every discrete feature included in the Phase 1/MVP release as defined by the implementation roadmap. Features are organized by domain and explicitly marked with their type, user-facing visibility, and priority tier. No IBE, live pricing, or booking engine features appear in this list — those belong to Phase 2.

---

## Feature Classification Key

| Symbol              | Meaning                                                                      |
| ------------------- | ---------------------------------------------------------------------------- |
| 🟢 **P0**           | Non-negotiable. Launch is blocked without this feature.                      |
| 🟡 **P1**           | High priority. Included in MVP; launch is degraded without it.               |
| 🔵 **P2**           | Included in Phase 1 but can ship in a fast-follow patch if time-constrained. |
| 👤 **Guest-Facing** | Visible and interactive for public website visitors                          |
| 🔒 **Admin-Facing** | Internal team use only — reservations and content staff                      |
| ⚙️ **System**       | Infrastructure, security, or platform-level capability                       |

---

## 1. Global Site & Navigation Features

| #    | Feature                         | Priority | Type            | Description                                                                                                                                                                                             |
| ---- | ------------------------------- | -------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.01 | Global Navigation Bar           | 🟢 P0    | 👤 Guest-Facing | Sticky top navigation with Bestone brand logo, primary links (Collection, Hotels, Stories, Reserve), and a persistent "Reserve" CTA button. Collapses to hamburger on mobile.                           |
| 1.02 | Per-Property Navigation Context | 🟢 P0    | 👤 Guest-Facing | When inside a property sub-site, the navigation contextually surfaces that property's sections (Rooms, Dining, Experiences, Wellness, Gallery) while retaining global brand navigation                  |
| 1.03 | Mobile Responsive Navigation    | 🟢 P0    | 👤 Guest-Facing | Full-screen mobile menu overlay with animated open/close, all navigation links accessible, brand-appropriate typography and spacing                                                                     |
| 1.04 | Global Footer                   | 🟢 P0    | 👤 Guest-Facing | Brand footer with property quick-links, About, Press, Careers, Contact, social media icons, legal links (Privacy Policy, Terms, Cookie Policy), copyright notice                                        |
| 1.05 | Cookie Consent Banner           | 🟢 P0    | 👤 Guest-Facing | GDPR/CCPA-compliant cookie consent banner with Accept All, Reject Non-Essential, and Manage Preferences options. Persists user preference in localStorage. Blocks analytics scripts until consent given |
| 1.06 | Privacy Policy Page             | 🟢 P0    | 👤 Guest-Facing | Full legal privacy policy page covering data collection, PII use, retention periods, guest rights, and contact details for data requests                                                                |
| 1.07 | Terms & Conditions Page         | 🟢 P0    | 👤 Guest-Facing | Static legal terms page covering website use terms                                                                                                                                                      |
| 1.08 | Cookie Policy Page              | 🟡 P1    | 👤 Guest-Facing | Dedicated page documenting all cookies used, their purpose, duration, and opt-out instructions                                                                                                          |
| 1.09 | 404 Error Page                  | 🟢 P0    | 👤 Guest-Facing | On-brand custom 404 page with brand imagery, helpful navigation links, and a soft CTA to explore the collection or contact the team                                                                     |
| 1.10 | 500 Error Page                  | 🟢 P0    | 👤 Guest-Facing | On-brand server error page with graceful messaging and contact fallback                                                                                                                                 |
| 1.11 | Scroll-to-Top Behavior          | 🔵 P2    | 👤 Guest-Facing | Smooth scroll-to-top on navigation between pages                                                                                                                                                        |
| 1.12 | Breadcrumb Navigation           | 🔵 P2    | 👤 Guest-Facing | Structured breadcrumb trail on deep pages (e.g., Collection → Bestone Aspen → Rooms → The Summit Suite) for navigation context and SEO                                                                  |

---

## 2. Brand Homepage Features

| #    | Feature                          | Priority | Type            | Description                                                                                                                                                                                                             |
| ---- | -------------------------------- | -------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.01 | Full-Screen Hero Section         | 🟢 P0    | 👤 Guest-Facing | Cinematic full-viewport hero with autoplay looping video (bandwidth-aware fallback to high-resolution static image). Overlay with brand headline, tagline, and dual CTAs: "Explore the Collection" and "Reserve a Stay" |
| 2.02 | Bandwidth-Aware Video Playback   | 🟢 P0    | 👤 Guest-Facing | Detects slow connection (2G/3G) or `prefers-reduced-motion` and automatically serves static hero image instead of video. No manual user action required                                                                 |
| 2.03 | Property Collection Showcase     | 🟢 P0    | 👤 Guest-Facing | Horizontal or grid showcase of all Bestone properties on the homepage — each card shows property hero image, name, location, tagline, and link to property landing page                                                 |
| 2.04 | Brand Story / Philosophy Section | 🟢 P0    | 👤 Guest-Facing | Editorial section communicating the Bestone brand ethos, founding story, and collection philosophy through long-form copy and supporting imagery                                                                        |
| 2.05 | Featured Editorial Story         | 🟡 P1    | 👤 Guest-Facing | A single featured long-form brand story or editorial piece surfaced on the homepage, linking to the full Stories section                                                                                                |
| 2.06 | Homepage Inquiry CTA Section     | 🟢 P0    | 👤 Guest-Facing | Dedicated above-fold or mid-page CTA block inviting visitors to submit a reservation inquiry — links to the centralized Inquiry Form                                                                                    |
| 2.07 | Social Proof / Recognition Strip | 🔵 P2    | 👤 Guest-Facing | Horizontal strip displaying press recognition logos (e.g., Condé Nast Traveler, Forbes Travel Guide, Travel + Leisure) or award badges                                                                                  |
| 2.08 | Instagram / Visual Feed Teaser   | 🔵 P2    | 👤 Guest-Facing | Static curated image grid (not a live API feed) showcasing brand Instagram aesthetic — images sourced from Cloudinary, managed via CMS                                                                                  |

---

## 3. Property Collection Page Features

| #    | Feature                       | Priority | Type            | Description                                                                                                                                                              |
| ---- | ----------------------------- | -------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 3.01 | All-Properties Grid/List View | 🟢 P0    | 👤 Guest-Facing | Full collection page displaying all Bestone properties with hero image, property name, location, one-line tagline, and "Discover" CTA per property                       |
| 3.02 | Property Status Indicators    | 🟡 P1    | 👤 Guest-Facing | Visual indicators for property status: "Open," "Coming Soon," or "Seasonal Closure." Coming Soon properties display but with restricted navigation (teaser content only) |
| 3.03 | Filter by Location/Region     | 🔵 P2    | 👤 Guest-Facing | Client-side filtering of properties by geographic region or state (no server round-trip — all properties pre-loaded on page)                                             |
| 3.04 | Animated Property Cards       | 🟡 P1    | 👤 Guest-Facing | Luxury-grade card hover animations (subtle image zoom, overlay reveal with tagline) — respects `prefers-reduced-motion`                                                  |

---

## 4. Individual Property Landing Page Features

| #    | Feature                           | Priority | Type            | Description                                                                                                                                                             |
| ---- | --------------------------------- | -------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.01 | Property-Specific Visual Identity | 🟢 P0    | 👤 Guest-Facing | Each property page renders with its own distinct color palette, typography accent, and logo variant, injected via CSS custom properties at layout level — no JS flicker |
| 4.02 | Property Hero Section             | 🟢 P0    | 👤 Guest-Facing | Full-bleed hero with property-specific autoplay video or image, property name, tagline, and primary CTA ("Reserve at [Property Name]")                                  |
| 4.03 | Property Brand Narrative Section  | 🟢 P0    | 👤 Guest-Facing | Long-form editorial introduction to the property — its location, history, architectural character, design ethos, and unique positioning within the collection           |
| 4.04 | Location & Setting Section        | 🟢 P0    | 👤 Guest-Facing | Description of the property's geographic setting, nearby landmarks, activities, and destination context — supported by editorial photography                            |
| 4.05 | Room & Suite Preview Section      | 🟢 P0    | 👤 Guest-Facing | Featured rooms/suites grid on the property landing page — 3–6 highlighted rooms with hero image, name, short description, and "View Details" link                       |
| 4.06 | Amenity Highlights Section        | 🟢 P0    | 👤 Guest-Facing | Visual icon grid or illustrated list of property amenities (pool, spa, fitness center, concierge, dining, etc.) — managed via CMS                                       |
| 4.07 | Dining Preview Section            | 🟡 P1    | 👤 Guest-Facing | Overview of on-property dining venues with name, cuisine type, brief description, and hero image — links to full Dining sub-page                                        |
| 4.08 | Experiences Preview Section       | 🟡 P1    | 👤 Guest-Facing | Curated preview of signature experiences available at the property (e.g., guided hikes, wine tastings, cultural tours) — links to full Experiences sub-page             |
| 4.09 | Wellness/Spa Preview Section      | 🟡 P1    | 👤 Guest-Facing | Spa and wellness offering overview with featured treatment or philosophy — links to full Wellness sub-page                                                              |
| 4.10 | Events & Weddings Teaser          | 🔵 P2    | 👤 Guest-Facing | Brief section highlighting private event and wedding capabilities — links to dedicated Events sub-page                                                                  |
| 4.11 | Property-Level Inquiry CTA        | 🟢 P0    | 👤 Guest-Facing | Persistent "Reserve at [Property Name]" CTA section — floats on scroll or appears at strategic page intervals. Pre-populates inquiry form with this property selected   |
| 4.12 | Story Blocks (Editorial Modules)  | 🟡 P1    | 👤 Guest-Facing | CMS-managed modular content blocks allowing rich editorial layouts: full-width image, split image/text, pull quote, image carousel, video embed, and text-only sections |
| 4.13 | Property Navigation (Sub-Nav)     | 🟢 P0    | 👤 Guest-Facing | Horizontal sub-navigation within each property section (Rooms, Dining, Experiences, Wellness, Gallery, Reserve) — sticky on scroll                                      |

---

## 5. Rooms & Suites Features

| #    | Feature                          | Priority | Type            | Description                                                                                                                                                                                                                  |
| ---- | -------------------------------- | -------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5.01 | Room Catalog Page (per Property) | 🟢 P0    | 👤 Guest-Facing | Full listing of all room types for a property with hero image, room name, category badge, bed configuration, occupancy, square footage, and "View Details" link                                                              |
| 5.02 | Room Category Filtering          | 🔵 P2    | 👤 Guest-Facing | Client-side filter tabs (All, Rooms, Suites, Villas) to filter room catalog without page reload                                                                                                                              |
| 5.03 | Individual Room Detail Page      | 🟢 P0    | 👤 Guest-Facing | Dedicated page per room type with: full gallery, room name, category, square footage, bed configuration, max occupancy, view type, full description, featured amenities list, and display-only starting rate with disclaimer |
| 5.04 | Room Photo Gallery               | 🟢 P0    | 👤 Guest-Facing | Lightbox-enabled full-screen image gallery per room with keyboard navigation, swipe support on mobile, and accessible close/navigate controls                                                                                |
| 5.05 | Display-Only Starting Rate       | 🟡 P1    | 👤 Guest-Facing | Non-live "Starting from $XXX per night" rate display with mandatory disclaimer: "Rates subject to availability. Contact us to reserve." Rate is CMS-managed static value — no live pricing                                   |
| 5.06 | Room-Specific Inquiry CTA        | 🟢 P0    | 👤 Guest-Facing | "Inquire About This Room" CTA on each room detail page — pre-populates inquiry form with property AND specific room pre-selected                                                                                             |
| 5.07 | Room Amenity Icons/List          | 🟡 P1    | 👤 Guest-Facing | Visual icon grid listing room-specific amenities (fireplace, soaking tub, private terrace, butler service, etc.)                                                                                                             |
| 5.08 | Similar Rooms Recommendation     | 🔵 P2    | 👤 Guest-Facing | "You May Also Like" section at bottom of room detail page showing 2–3 other rooms at the same property — CMS-curated, not algorithmic                                                                                        |

---

## 6. Dining Features

| #    | Feature                              | Priority | Type            | Description                                                                                                                                                           |
| ---- | ------------------------------------ | -------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 6.01 | Dining Venues Listing (per Property) | 🟢 P0    | 👤 Guest-Facing | Full list of dining venues at the property with venue name, cuisine type, meal periods (breakfast, lunch, dinner, bar), hero image, and brief description             |
| 6.02 | Individual Dining Venue Detail       | 🟡 P1    | 👤 Guest-Facing | Dedicated content section (or page) per dining venue with full description, gallery, chef spotlight (if applicable), ambiance narrative, and hours                    |
| 6.03 | Menu Preview (Static PDF or Imagery) | 🔵 P2    | 👤 Guest-Facing | CMS-managed static menu preview — either a downloadable PDF or a curated image of featured dishes. No live menu integration in Phase 1                                |
| 6.04 | Dining Inquiry/Reservation Note      | 🟡 P1    | 👤 Guest-Facing | Inline note within dining pages directing guests to contact the property for dining reservations — links to contact/inquiry form or displays reservation phone number |

---

## 7. Experiences Features

| #    | Feature                            | Priority | Type            | Description                                                                                                                                                    |
| ---- | ---------------------------------- | -------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 7.01 | Experiences Catalog (per Property) | 🟢 P0    | 👤 Guest-Facing | Curated listing of signature experiences offered at the property — each with name, category tag, hero image, short description, and duration/pricing indicator |
| 7.02 | Individual Experience Detail       | 🟡 P1    | 👤 Guest-Facing | Full experience description with narrative copy, supporting imagery, what's included, duration, season availability, and inquiry CTA                           |
| 7.03 | Experience Category Tags           | 🔵 P2    | 👤 Guest-Facing | Filter/tag system for experience categories: Adventure, Culinary, Cultural, Wellness, Family, Romantic — client-side filtering only                            |
| 7.04 | Seasonal Availability Notation     | 🔵 P2    | 👤 Guest-Facing | CMS-managed text indicator on experience listings noting seasonal availability (e.g., "Available June–September")                                              |

---

## 8. Wellness / Spa Features

| #    | Feature                      | Priority | Type            | Description                                                                                                                                                     |
| ---- | ---------------------------- | -------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8.01 | Wellness / Spa Overview Page | 🟢 P0    | 👤 Guest-Facing | Full wellness philosophy narrative, spa facility description, hero imagery, and signature treatment highlights                                                  |
| 8.02 | Treatment Menu Display       | 🟡 P1    | 👤 Guest-Facing | Static display of treatment categories and featured treatments — name, duration, short description, and price indicator. No live booking integration in Phase 1 |
| 8.03 | Spa Facilities Highlights    | 🟡 P1    | 👤 Guest-Facing | Visual showcase of spa facilities (thermal pools, steam rooms, relaxation lounges, fitness center) with imagery and descriptions                                |
| 8.04 | Spa Inquiry Note             | 🟡 P1    | 👤 Guest-Facing | Clear messaging directing guests to contact the property to schedule spa treatments — contact number and/or inquiry form link                                   |

---

## 9. Events & Weddings Features

| #    | Feature                         | Priority | Type            | Description                                                                                                                                                                            |
| ---- | ------------------------------- | -------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 9.01 | Events & Weddings Overview Page | 🟡 P1    | 👤 Guest-Facing | Overview of private event capabilities — weddings, corporate retreats, intimate celebrations — with editorial narrative and hero imagery                                               |
| 9.02 | Event Spaces Listing            | 🟡 P1    | 👤 Guest-Facing | Gallery and description of available event spaces with capacity, configuration options, and features                                                                                   |
| 9.03 | Weddings Section                | 🟡 P1    | 👤 Guest-Facing | Dedicated wedding content section with aspirational imagery, services overview, and testimonial or editorial narrative                                                                 |
| 9.04 | Event Inquiry CTA               | 🟢 P0    | 👤 Guest-Facing | Prominent "Plan Your Event" inquiry form CTA — uses the same inquiry system as room inquiries but with event-specific form fields (event type, estimated guest count, preferred dates) |

---

## 10. Property Gallery Features

| #     | Feature                     | Priority | Type            | Description                                                                                                                                      |
| ----- | --------------------------- | -------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 10.01 | Full Property Gallery Page  | 🟢 P0    | 👤 Guest-Facing | Masonry or grid gallery of all property photography — rooms, dining, outdoor, spa, events — organized by category tabs                           |
| 10.02 | Gallery Category Filtering  | 🟡 P1    | 👤 Guest-Facing | Client-side filter tabs: All, Rooms, Dining, Outdoor, Spa, Events — instantly filters gallery grid without page reload                           |
| 10.03 | Full-Screen Lightbox Viewer | 🟢 P0    | 👤 Guest-Facing | Full-screen image lightbox with swipe navigation (mobile), keyboard navigation (desktop), image counter, and accessible close button             |
| 10.04 | Lazy Loading Gallery Images | 🟢 P0    | 👤 Guest-Facing | All gallery images below fold load lazily — only images in the viewport are fetched, preventing performance degradation on image-heavy galleries |
| 10.05 | Image Caption Display       | 🔵 P2    | 👤 Guest-Facing | Optional caption overlay in lightbox view — CMS-managed per image, displays subject or location context                                          |

---

## 11. Brand Stories / Editorial Features

| #     | Feature                         | Priority | Type            | Description                                                                                                                                              |
| ----- | ------------------------------- | -------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11.01 | Stories Index Page              | 🟡 P1    | 👤 Guest-Facing | Paginated listing of all brand editorial stories — each with featured image, title, category tag, excerpt, publish date, and read time estimate          |
| 11.02 | Individual Story / Article Page | 🟡 P1    | 👤 Guest-Facing | Full long-form article with rich editorial layout — hero image, author attribution, rich text body with inline images, pull quotes, and embedded content |
| 11.03 | Story Category Tags             | 🔵 P2    | 👤 Guest-Facing | Filter stories by category: Destinations, Culture, Wellness, Culinary, Behind the Brand — client-side filtering                                          |
| 11.04 | Related Stories Section         | 🔵 P2    | 👤 Guest-Facing | 2–3 editorially curated related stories surfaced at the bottom of each article — CMS-managed, not algorithmic                                            |
| 11.05 | Story Social Sharing            | 🔵 P2    | 👤 Guest-Facing | Native share API (mobile) and static social share links (Twitter/X, Facebook, copy link) on story detail pages — no third-party social SDK loaded        |
| 11.06 | Story SEO Optimization          | 🟢 P0    | 👤 Guest-Facing | Each story generates proper Open Graph meta tags, Twitter Card tags, structured data (Article schema), and a canonical URL for indexing                  |

---

## 12. Reservation Inquiry System Features

| #     | Feature                            | Priority | Type            | Description                                                                                                                                                                                            |
| ----- | ---------------------------------- | -------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 12.01 | Centralized Inquiry Form Page      | 🟢 P0    | 👤 Guest-Facing | Brand-level inquiry page at `/reserve` with full multi-step or single-page inquiry form accessible regardless of which property the guest arrived from                                                 |
| 12.02 | Property-Specific Inquiry Page     | 🟢 P0    | 👤 Guest-Facing | Property-prefilled inquiry form at `/hotels/[slug]/reserve` — property field is pre-selected and styled with that property's visual identity                                                           |
| 12.03 | Property Selection Field           | 🟢 P0    | 👤 Guest-Facing | Dropdown or visual selector listing all active Bestone properties — allows guests to switch property if arriving from the brand-level form                                                             |
| 12.04 | Room Pre-selection from Room Page  | 🟢 P0    | 👤 Guest-Facing | When a guest clicks "Inquire About This Room" on a room detail page, the inquiry form opens with both property AND specific room pre-populated                                                         |
| 12.05 | Guest Information Fields           | 🟢 P0    | 👤 Guest-Facing | First name, last name, email address, phone number (optional), country of residence, preferred contact method (email/phone/WhatsApp), preferred contact time                                           |
| 12.06 | Stay Details Fields                | 🟢 P0    | 👤 Guest-Facing | Arrival date (date picker), departure date (date picker), number of adults, number of children, children's ages (if applicable)                                                                        |
| 12.07 | Special Occasion Field             | 🟡 P1    | 👤 Guest-Facing | Optional dropdown: Anniversary, Birthday, Honeymoon, Babymoon, Proposal, Corporate Retreat, None — used to personalize team follow-up                                                                  |
| 12.08 | Special Requests / Notes Field     | 🟢 P0    | 👤 Guest-Facing | Free-text textarea (max 2,000 characters) for guest special requests, preferences, and additional context — server-side sanitized                                                                      |
| 12.09 | Budget Indicator Field             | 🔵 P2    | 👤 Guest-Facing | Optional field: "Approximate nightly budget" with preset ranges — aids reservations team in qualifying and matching appropriate room options                                                           |
| 12.10 | Package Interest Field             | 🔵 P2    | 👤 Guest-Facing | Optional multi-select checkboxes for package interest: Honeymoon Package, Spa Package, Culinary Experience, Adventure Package — CMS-managed options                                                    |
| 12.11 | GDPR Consent Checkbox              | 🟢 P0    | 👤 Guest-Facing | Mandatory explicit consent checkbox with linked Privacy Policy — form cannot be submitted without consent. Timestamp and consent status recorded in database                                           |
| 12.12 | Marketing Opt-In Checkbox          | 🟢 P0    | 👤 Guest-Facing | Separate optional checkbox for marketing communications — pre-unchecked per GDPR best practice                                                                                                         |
| 12.13 | Real-Time Client-Side Validation   | 🟢 P0    | 👤 Guest-Facing | Inline validation feedback as guest types — email format, required fields, date logic (check-out must be after check-in, minimum 1 night) — in brand-appropriate error styling                         |
| 12.14 | Server-Side Validation             | 🟢 P0    | ⚙️ System       | Full Zod schema validation on API route — client-side validation is UX-only; server never trusts client input                                                                                          |
| 12.15 | Honeypot Spam Field                | 🟢 P0    | ⚙️ System       | Invisible form field hidden via CSS — not visible to human users. If populated, submission is silently flagged as bot without informing the submitter                                                  |
| 12.16 | Time-on-Page Bot Detection         | 🟢 P0    | ⚙️ System       | Server checks time between form render and submission — submissions in < 5 seconds are silently logged as suspected bots and not stored as real inquiries                                              |
| 12.17 | reCAPTCHA v3 Score Evaluation      | 🟡 P1    | ⚙️ System       | Invisible Google reCAPTCHA v3 score evaluated server-side on submission. Score < 0.3 triggers silent bot handling. No user-visible challenge                                                           |
| 12.18 | Rate Limiting (Per IP)             | 🟢 P0    | ⚙️ System       | Maximum 5 inquiry submissions per IP address per hour. 6th request receives 429 response with retry-after header                                                                                       |
| 12.19 | Duplicate Detection                | 🟢 P0    | ⚙️ System       | Duplicate check via HMAC of guest email + property + check-in date within 24 hours — returns original reference number idempotently                                                                    |
| 12.20 | Unique Reference Number Generation | 🟢 P0    | 👤 Guest-Facing | Every inquiry receives a human-readable reference number (e.g., `BES-2025-004721`) displayed on the confirmation screen and included in the confirmation email                                         |
| 12.21 | Inquiry Confirmation Screen        | 🟢 P0    | 👤 Guest-Facing | Post-submission branded confirmation page displaying: reference number, summary of inquiry details, expected response time ("Our team will be in touch within 24 hours"), and contact fallback options |
| 12.22 | Guest Auto-Confirmation Email      | 🟢 P0    | 👤 Guest-Facing | Automated branded transactional email to guest confirming receipt of their inquiry — includes reference number, summary, property contact details, and brand signature                                 |
| 12.23 | Staff Notification Email           | 🟢 P0    | 🔒 Admin-Facing | Automated email to the property's reservations team notifying them of a new inquiry — includes all inquiry details, guest contact information, and direct link to admin dashboard record               |
| 12.24 | Multi-Step Form UI (Optional)      | 🔵 P2    | 👤 Guest-Facing | Progressive multi-step form layout (Step 1: Property & Dates, Step 2: Guest Info, Step 3: Preferences, Step 4: Review & Submit) as an alternative to single-page form — reduces visual overwhelm       |
| 12.25 | Form Progress Indicator            | 🔵 P2    | 👤 Guest-Facing | Visual step indicator if multi-step form is implemented — shows current step and total steps in brand-appropriate styling                                                                              |

---

## 13. Static / Informational Pages

| #     | Feature                      | Priority | Type            | Description                                                                                                                                                                  |
| ----- | ---------------------------- | -------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 13.01 | About Bestone Page           | 🟢 P0    | 👤 Guest-Facing | Brand story, founding philosophy, leadership message, collection ethos — editorial layout with imagery                                                                       |
| 13.02 | Careers Page                 | 🟡 P1    | 👤 Guest-Facing | Overview of Bestone as an employer with brand values, culture narrative, and a simple "Send Us Your CV" contact form or email link — no ATS integration in Phase 1           |
| 13.03 | Press / Media Page           | 🟡 P1    | 👤 Guest-Facing | Press recognition logos, selected press quotes, media kit download link (PDF), and media contact email address                                                               |
| 13.04 | Contact Page                 | 🟢 P0    | 👤 Guest-Facing | Brand-level contact page with: general inquiry email, media contact, reservations contact, individual property address and phone listings, and a simple general contact form |
| 13.05 | Gift Cards Teaser Page       | 🔵 P2    | 👤 Guest-Facing | "Coming Soon" styled teaser for the gift card program — captures email interest via a simple waitlist field                                                                  |
| 13.06 | Loyalty Program Teaser Page  | 🔵 P2    | 👤 Guest-Facing | "Coming Soon" styled loyalty program page — articulates the program concept and captures email waitlist sign-ups                                                             |
| 13.07 | Accessibility Statement Page | 🟡 P1    | 👤 Guest-Facing | WCAG 2.1 AA compliance statement, known limitations, contact details for accessibility assistance, and date of last audit                                                    |

---

## 14. SEO & Discoverability Features

| #     | Feature                            | Priority | Type            | Description                                                                                                                                                                                                       |
| ----- | ---------------------------------- | -------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.01 | Dynamic Meta Titles & Descriptions | 🟢 P0    | ⚙️ System       | Every page generates unique, CMS-managed meta title and description tags — property and room pages auto-generate if not manually set                                                                              |
| 14.02 | Open Graph Tags                    | 🟢 P0    | ⚙️ System       | Full OG tag set (og:title, og:description, og:image, og:url, og:type) on all pages — enables branded link previews on social platforms                                                                            |
| 14.03 | Twitter Card Tags                  | 🟡 P1    | ⚙️ System       | Twitter/X `summary_large_image` card tags on all pages — consistent with OG image strategy                                                                                                                        |
| 14.04 | Structured Data (JSON-LD)          | 🟡 P1    | ⚙️ System       | JSON-LD structured data schemas per page type: `Hotel` for property pages, `LodgingBusiness` for property details, `Article` for story pages, `Organization` for brand pages, `BreadcrumbList` for all deep pages |
| 14.05 | Canonical URL Tags                 | 🟢 P0    | ⚙️ System       | Canonical URL tag on every page to prevent duplicate content issues — auto-generated from route structure                                                                                                         |
| 14.06 | XML Sitemap                        | 🟢 P0    | ⚙️ System       | Auto-generated XML sitemap at `/sitemap.xml` including all property, room, dining, experience, and story pages — updated via ISR when new content is published                                                    |
| 14.07 | Robots.txt                         | 🟢 P0    | ⚙️ System       | `/robots.txt` with proper crawler directives — allows indexing of all public pages, disallows `/admin/*`, `/api/*`, and staging environments                                                                      |
| 14.08 | Hreflang Tags                      | 🔵 P2    | ⚙️ System       | Hreflang tags pre-configured for future multi-language expansion — Phase 1 uses `en-us` only but the mechanism is in place                                                                                        |
| 14.09 | Image Alt Text                     | 🟢 P0    | 👤 Guest-Facing | All content images have CMS-managed descriptive alt text — decorative images use `alt=""` per accessibility best practice                                                                                         |
| 14.10 | Semantic HTML Structure            | 🟢 P0    | ⚙️ System       | All pages use correct HTML5 semantic elements (`<main>`, `<article>`, `<section>`, `<nav>`, `<header>`, `<footer>`, `<aside>`) for crawler and screen reader correctness                                          |
| 14.11 | Page Speed Optimization            | 🟢 P0    | ⚙️ System       | LCP < 1.8s, CLS < 0.05, INP < 100ms — enforced via Lighthouse CI in the deployment pipeline. Builds fail if targets are missed                                                                                    |

---

## 15. Admin Dashboard Features

| #     | Feature                        | Priority | Type            | Description                                                                                                                                                                                          |
| ----- | ------------------------------ | -------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 15.01 | Secure Admin Login             | 🟢 P0    | 🔒 Admin-Facing | Email + password authentication with MFA (TOTP-based authenticator app) enforced for all admin users. Session timeout after 4 hours of inactivity                                                    |
| 15.02 | Role-Based Access Control      | 🟢 P0    | 🔒 Admin-Facing | Four roles: Super Admin (full access), Property Manager (own property only), Reservations Agent (inquiry management), Content Editor (read-only on inquiries). Permissions enforced server-side      |
| 15.03 | Property-Scoped Inquiry Access | 🟢 P0    | 🔒 Admin-Facing | Property Managers and Reservations Agents can only view and manage inquiries for their assigned property — cannot see inquiries for other properties                                                 |
| 15.04 | Inquiry Dashboard / List View  | 🟢 P0    | 🔒 Admin-Facing | Paginated, sortable, filterable table of all inquiries — columns: Reference Number, Guest Name, Property, Check-In Date, Nights, Adults, Status, Submitted At                                        |
| 15.05 | Inquiry Filtering & Search     | 🟢 P0    | 🔒 Admin-Facing | Filter by: property, status, date range, submission date. Search by reference number or guest surname                                                                                                |
| 15.06 | Individual Inquiry Detail View | 🟢 P0    | 🔒 Admin-Facing | Full inquiry detail page showing: all guest information (decrypted on authorized view), stay details, attribution data, package interests, special requests, and full audit log                      |
| 15.07 | Inquiry Status Management      | 🟢 P0    | 🔒 Admin-Facing | Staff can update inquiry status through the workflow: Submitted → Acknowledged → Under Review → Responded → Awaiting Guest → Converted / Lost. Each status change is logged with timestamp and actor |
| 15.08 | Internal Notes                 | 🟡 P1    | 🔒 Admin-Facing | Staff-only internal notes field on each inquiry — visible only in admin dashboard, never to guest. Supports multi-line text with timestamp of last update                                            |
| 15.09 | Staff Assignment               | 🟡 P1    | 🔒 Admin-Facing | Assign an inquiry to a specific reservations agent — assigned agent receives email notification. Inquiry is highlighted in their personal queue                                                      |
| 15.10 | Follow-Up Scheduling           | 🔵 P2    | 🔒 Admin-Facing | Set a follow-up date/time on an inquiry — dashboard displays overdue and upcoming follow-ups in a sorted queue view                                                                                  |
| 15.11 | Inquiry CSV Export             | 🟢 P0    | 🔒 Admin-Facing | Export filtered inquiry results to CSV — includes all non-PII fields by default. PII export requires Super Admin role and is logged in audit trail                                                   |
| 15.12 | Email Notification Log         | 🟡 P1    | 🔒 Admin-Facing | Per-inquiry log of all emails sent (confirmation to guest, staff notification) with send status, timestamp, and Postmark delivery status                                                             |
| 15.13 | Audit Log Viewer               | 🟡 P1    | 🔒 Admin-Facing | Immutable per-inquiry audit log showing all actions, status changes, note additions, and email events with actor and timestamp                                                                       |
| 15.14 | Admin User Management          | 🟢 P0    | 🔒 Admin-Facing | Super Admin can create, edit, deactivate admin users. Assign roles and property access. Force MFA re-enrollment. View last login timestamp                                                           |
| 15.15 | Dashboard Overview / Summary   | 🟡 P1    | 🔒 Admin-Facing | Summary dashboard cards: Total inquiries (this month), Open inquiries, Inquiries by property, Average response time — displayed on admin home screen                                                 |
| 15.16 | Mobile-Responsive Admin        | 🔵 P2    | 🔒 Admin-Facing | Admin dashboard is usable on tablet and mobile — enabling reservations managers to review and update inquiries while away from a desktop                                                             |

---

## 16. Security & Infrastructure Features

| #     | Feature                                | Priority | Type      | Description                                                                                                                                                                                                |
| ----- | -------------------------------------- | -------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 16.01 | TLS 1.3 Enforcement                    | 🟢 P0    | ⚙️ System | All traffic served exclusively over TLS 1.3. TLS 1.0 and 1.1 explicitly disabled                                                                                                                           |
| 16.02 | HSTS Header                            | 🟢 P0    | ⚙️ System | HTTP Strict Transport Security header with `max-age=31536000; includeSubDomains; preload` — submitted to HSTS preload list                                                                                 |
| 16.03 | Content Security Policy (CSP)          | 🟢 P0    | ⚙️ System | Strict CSP header blocking unauthorized script execution, inline scripts, and unauthorized external domains — configured via Next.js headers                                                               |
| 16.04 | CSRF Protection                        | 🟢 P0    | ⚙️ System | Double-submit cookie pattern on all POST form submissions — server validates token on every mutation request                                                                                               |
| 16.05 | XSS Prevention                         | 🟢 P0    | ⚙️ System | All user-supplied content sanitized via DOMPurify server-side before storage. React's JSX rendering prevents DOM-based XSS by default                                                                      |
| 16.06 | PII Encryption at Rest                 | 🟢 P0    | ⚙️ System | Guest email and phone number encrypted at column level using AES-256-GCM before database storage. Decryption only occurs on authorized admin view — logged in audit trail                                  |
| 16.07 | IP Address Hashing                     | 🟢 P0    | ⚙️ System | IP addresses stored as SHA-256 hashes only — not reversible. Used solely for rate limiting and bot detection correlation                                                                                   |
| 16.08 | Cloudflare WAF                         | 🟢 P0    | ⚙️ System | Web Application Firewall with managed ruleset for OWASP Top 10 threats, SQL injection, XSS, and known malicious IP blocking                                                                                |
| 16.09 | Rate Limiting (Cloudflare + App Layer) | 🟢 P0    | ⚙️ System | Two-layer rate limiting: Cloudflare WAF rules (network level) + application-level rate limiter in Next.js API routes                                                                                       |
| 16.10 | Security Response Headers              | 🟢 P0    | ⚙️ System | Full security header suite: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restricting camera/microphone/geolocation |
| 16.11 | Automated Dependency Scanning          | 🟢 P0    | ⚙️ System | Dependabot and Snyk CI scanning on every pull request — critical vulnerability PRs are auto-merged after review; builds fail on known critical CVEs                                                        |
| 16.12 | Secrets Management                     | 🟢 P0    | ⚙️ System | All API keys, database credentials, and service tokens stored in Vercel Environment Variables + Doppler — never committed to version control                                                               |
| 16.13 | Database Connection Security           | 🟢 P0    | ⚙️ System | PostgreSQL accessible only via private VPC — no public internet exposure. Connection via PgBouncer connection pooler only. All connections require SSL                                                     |
| 16.14 | Automated Database Backups             | 🟢 P0    | ⚙️ System | Daily automated encrypted backups with 30-day retention stored in a separate AWS region — restore procedure tested quarterly                                                                               |
| 16.15 | Admin Session Security                 | 🟢 P0    | ⚙️ System | Rotating session tokens, HttpOnly + Secure + SameSite=Strict cookies, 4-hour inactivity timeout, session invalidation on password change                                                                   |
| 16.16 | Sanity Webhook HMAC Validation         | 🟢 P0    | ⚙️ System | All incoming Sanity CMS webhooks validated against HMAC-SHA256 signature before processing ISR revalidation — prevents unauthorized cache busting                                                          |

---

## 17. Performance & Optimization Features

| #     | Feature                               | Priority | Type            | Description                                                                                                                                                               |
| ----- | ------------------------------------- | -------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 17.01 | Static Site Generation (SSG)          | 🟢 P0    | ⚙️ System       | Homepage, About, Press, Careers, and other low-change pages are fully pre-rendered at build time — served from CDN with zero server computation                           |
| 17.02 | Incremental Static Regeneration (ISR) | 🟢 P0    | ⚙️ System       | Property pages, room pages, and experience pages use ISR with 30–120 second revalidation windows — near-real-time CMS updates without full rebuilds                       |
| 17.03 | Next.js Image Optimization            | 🟢 P0    | ⚙️ System       | All `<Image>` components use Next.js automatic WebP/AVIF conversion, responsive srcsets, and lazy loading — Cloudinary provides the transformation pipeline               |
| 17.04 | Cloudinary CDN Image Delivery         | 🟢 P0    | ⚙️ System       | All media assets served via Cloudinary CDN with automatic format selection (AVIF → WebP → JPEG fallback), quality auto-optimization, and responsive breakpoint generation |
| 17.05 | Critical CSS Inlining                 | 🟢 P0    | ⚙️ System       | Above-the-fold CSS is inlined in the `<head>` — eliminates render-blocking CSS for the initial viewport                                                                   |
| 17.06 | Font Subsetting & Display Swap        | 🟢 P0    | ⚙️ System       | Custom fonts subset to used character ranges only. `font-display: swap` prevents invisible text during font load. Loaded via `next/font` for zero layout shift            |
| 17.07 | Lazy Loading for Below-Fold Images    | 🟢 P0    | ⚙️ System       | All below-fold images use `loading="lazy"` — browser defers fetch until image approaches viewport                                                                         |
| 17.08 | Blur-Up LQIP Image Loading            | 🟡 P1    | 👤 Guest-Facing | Low Quality Image Placeholder (tiny blurred base64 thumbnail) displayed while full-resolution image loads — creates premium progressive reveal effect                     |
| 17.09 | JavaScript Bundle Splitting           | 🟢 P0    | ⚙️ System       | Next.js automatic code splitting ensures no page loads JavaScript it doesn't need — per-page bundles, shared chunk optimization                                           |
| 17.10 | Lighthouse CI Budget Enforcement      | 🟢 P0    | ⚙️ System       | CI pipeline runs Lighthouse on every pull request — build fails if LCP, CLS, INP, or Performance Score falls below defined thresholds                                     |
| 17.11 | Edge Network Delivery (Vercel)        | 🟢 P0    | ⚙️ System       | Application served from Vercel's global edge network — requests served from the nearest PoP, minimizing latency for US-based guests                                       |
| 17.12 | HTTP/3 (QUIC)                         | 🟡 P1    | ⚙️ System       | HTTP/3 enabled via Cloudflare — reduces connection establishment time especially on mobile networks                                                                       |
| 17.13 | Brotli Compression                    | 🟢 P0    | ⚙️ System       | All text-based assets (HTML, CSS, JS) served with Brotli compression — 20–26% smaller than gzip                                                                           |
| 17.14 | Prefetching of In-Viewport Links      | 🟡 P1    | 👤 Guest-Facing | Next.js `<Link>` components prefetch linked page data when links enter the viewport — subsequent navigation feels instantaneous                                           |

---

## 18. Analytics & Monitoring Features

| #     | Feature                            | Priority | Type      | Description                                                                                                                                                    |
| ----- | ---------------------------------- | -------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.01 | Plausible Analytics                | 🟢 P0    | ⚙️ System | Privacy-first, GDPR-compliant analytics — no cookie required, no personal data collected. Tracks pageviews, sessions, referrers, and device types per property |
| 18.02 | Custom Event Tracking              | 🟡 P1    | ⚙️ System | Custom Plausible events for: inquiry form start, inquiry form submission, gallery open, video play, CTA click — enables funnel analysis                        |
| 18.03 | UTM Parameter Capture              | 🟢 P0    | ⚙️ System | UTM parameters (source, medium, campaign) captured from URL and stored with each inquiry record — enables marketing attribution analysis                       |
| 18.04 | Sentry Error Monitoring            | 🟢 P0    | ⚙️ System | Real-time frontend and API error tracking with stack traces, affected user counts, and alert notifications — zero tolerance for unmonitored production errors  |
| 18.05 | Datadog Infrastructure Monitoring  | 🟢 P0    | ⚙️ System | Database CPU, memory, connection pool saturation, and API response time monitoring with configured alert thresholds and PagerDuty escalation                   |
| 18.06 | Datadog Synthetic Monitors         | 🟢 P0    | ⚙️ System | Automated synthetic tests running every 5 minutes against all critical routes — alerts on-call engineer within 2 minutes of failure                            |
| 18.07 | Datadog Real User Monitoring (RUM) | 🟡 P1    | ⚙️ System | Real-user Core Web Vitals tracking per property page — enables identification of property-specific performance regressions in production                       |
| 18.08 | Uptime Monitoring                  | 🟢 P0    | ⚙️ System | External uptime monitoring (Better Uptime or Datadog synthetic) with public status page and sub-5-minute incident detection                                    |

---

## 19. CMS & Content Management Features

| #     | Feature                              | Priority | Type            | Description                                                                                                                                                                                             |
| ----- | ------------------------------------ | -------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 19.01 | Sanity Studio (Hosted CMS Interface) | 🟢 P0    | 🔒 Admin-Facing | Content team accesses Sanity Studio to manage all property content, room data, gallery images, editorial stories, and site configuration — no code deployment required for content updates              |
| 19.02 | Real-Time Content Preview            | 🟡 P1    | 🔒 Admin-Facing | Sanity's live preview capability allows content editors to see changes rendered in the actual website design before publishing — reduces publish errors                                                 |
| 19.03 | Content Publishing Workflow          | 🟡 P1    | 🔒 Admin-Facing | Draft → Review → Published workflow in Sanity — content editors can save drafts without publishing; designated reviewers must approve before going live                                                 |
| 19.04 | Image Upload & Hotspot Management    | 🟢 P0    | 🔒 Admin-Facing | Content team can upload images directly in Sanity — Cloudinary integration handles transformation. Hotspot tool allows editors to define the focal point for auto-cropping                              |
| 19.05 | ISR Cache Revalidation via Webhook   | 🟢 P0    | ⚙️ System       | Publishing content in Sanity triggers a webhook that revalidates the relevant ISR page — live site updates within the configured revalidation window without full build                                 |
| 19.06 | CMS Role Separation                  | 🟡 P1    | 🔒 Admin-Facing | Sanity RBAC separates content editor access — property staff can only edit their own property's documents; brand-level content requires elevated permissions                                            |
| 19.07 | Rich Text Editor (Portable Text)     | 🟢 P0    | 🔒 Admin-Facing | Sanity's Portable Text editor for long-form content — supports headings, body text, bold, italic, links, inline images, and custom block types (pull quotes, CTAs) without exposing raw HTML to editors |

---

## Feature Count Summary

| Category                     | P0 Features | P1 Features | P2 Features | Total   |
| ---------------------------- | ----------- | ----------- | ----------- | ------- |
| Global Site & Navigation     | 8           | 2           | 2           | **12**  |
| Brand Homepage               | 5           | 1           | 2           | **8**   |
| Property Collection Page     | 1           | 1           | 2           | **4**   |
| Property Landing Pages       | 7           | 5           | 1           | **13**  |
| Rooms & Suites               | 4           | 2           | 2           | **8**   |
| Dining                       | 1           | 3           | 0           | **4**   |
| Experiences                  | 1           | 1           | 2           | **4**   |
| Wellness / Spa               | 1           | 3           | 0           | **4**   |
| Events & Weddings            | 1           | 3           | 0           | **4**   |
| Property Gallery             | 3           | 1           | 1           | **5**   |
| Brand Stories / Editorial    | 1           | 2           | 3           | **6**   |
| Reservation Inquiry System   | 18          | 2           | 5           | **25**  |
| Static / Informational Pages | 2           | 4           | 1           | **7**   |
| SEO & Discoverability        | 7           | 2           | 2           | **11**  |
| Admin Dashboard              | 7           | 6           | 3           | **16**  |
| Security & Infrastructure    | 16          | 0           | 0           | **16**  |
| Performance & Optimization   | 11          | 3           | 0           | **14**  |
| Analytics & Monitoring       | 5           | 3           | 0           | **8**   |
| CMS & Content Management     | 4           | 3           | 0           | **7**   |
| **TOTAL**                    | **103**     | **47**      | **26**      | **176** |

---

> **Scope Boundary Statement:** None of the 176 features listed above include a live Internet Booking Engine, real-time rate or availability data, global distribution system connectivity, payment processing, or any third-party booking API integration. All 176 features are fully deliverable within the 20-week Phase 1 timeline. The P2 features (26 total) represent the fast-follow backlog — shippable within 2 weeks post-launch if deprioritized during final development sprints.
