# Bestone Hotel — Remaining Service Connection & Deployment Runbook

## Purpose

This document lists the remaining processes required to connect real services and deploy the Bestone Hotel Phase 1 MVP. It is organized as a practical operational checklist.

## Current Codebase Status

The codebase is build-ready and review-ready, but not production-connected.

Passed in sandbox:

- Prisma schema validation.
- Prisma client generation.
- UI type-check.
- Web type-check.
- Admin type-check.
- Web production build.
- Admin production build.
- Static no-IBE/no-placeholder audit.

Still required:

- Real service accounts.
- Real environment variables.
- Real database migration.
- Real CMS content.
- Real media assets.
- Real email sending.
- Real admin authentication.
- Production monitoring.

---

# 1. Service Accounts to Provision

## 1.1 Vercel

Create projects:

- `bestone-web`
- `bestone-admin`
- Optional: `bestone-studio`

Required actions:

- Connect repository.
- Set root commands per app.
- Configure environment variables per project.
- Configure production domains.
- Enable preview deployments.

Recommended domains:

```text
www.bestone.com       → apps/web
admin.bestone.com     → apps/admin
studio.bestone.com    → apps/studio, optional
```

## 1.2 Supabase PostgreSQL

Create:

- Staging Supabase project.
- Production Supabase project.

Required actions:

- Copy pooled `DATABASE_URL`.
- Copy direct migration URL if needed.
- Configure backups.
- Configure database connection pooling.
- Run Prisma migration.
- Seed operational property references.

Commands:

```bash
pnpm --filter @bestone/database db:generate
pnpm --filter @bestone/database db:migrate
```

## 1.3 Supabase Auth

Required actions:

- Enable email/password auth.
- Enable MFA/TOTP.
- Configure allowed redirect URLs.
- Create initial Super Admin auth user.
- Create matching `admin_user_profiles` database row.
- Confirm admin session handling.

Production requirement:

- Admin dashboard must not remain mock-authenticated.
- All admin routes must enforce Auth + MFA + RBAC.

## 1.4 Sanity

Create:

- Sanity project.
- `development` dataset.
- `production` dataset.

Required actions:

- Deploy Studio.
- Load schemas.
- Create Brand Settings singleton.
- Create properties.
- Create rooms/suites.
- Create dining, experiences, wellness, events, galleries, stories, legal pages.
- Confirm `bookingMode` remains `manualInquiry`.
- Confirm `ibeGlobalMode` remains `disabled`.
- Configure webhook to `/api/revalidate`.
- Add HMAC secret matching `SANITY_REVALIDATE_SECRET`.

## 1.5 Cloudinary

Create:

- Cloudinary cloud.
- Folder taxonomy.

Suggested folders:

```text
bestone/brand
bestone/properties/[property-slug]/hero
bestone/properties/[property-slug]/rooms
bestone/properties/[property-slug]/dining
bestone/properties/[property-slug]/experiences
bestone/properties/[property-slug]/gallery
```

Required actions:

- Upload final approved imagery.
- Record public IDs in Sanity where required.
- Replace placeholder gradient blocks with image components.
- Confirm AVIF/WebP delivery.
- Confirm LQIP generation path.

## 1.6 Resend

Create:

- Resend account.
- Verified sending domain.

Required DNS:

- SPF.
- DKIM.
- DMARC recommended.

Required actions:

- Configure `RESEND_API_KEY`.
- Configure `RESEND_FROM_EMAIL`.
- Implement/enable queued email dispatch.
- Test guest confirmation email.
- Test staff notification email.

## 1.7 Upstash Redis

Create:

- Staging Redis database.
- Production Redis database.

Required actions:

- Configure `UPSTASH_REDIS_REST_URL`.
- Configure `UPSTASH_REDIS_REST_TOKEN`.
- Replace in-memory limiter internals with Upstash implementation.
- Test IP, session, and email-HMAC rate limits.

## 1.8 Cloudflare

Required actions:

- Move DNS to Cloudflare.
- Configure proxied records.
- Enable WAF baseline rules.
- Enable Turnstile.
- Configure Turnstile domains.
- Configure `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
- Configure `TURNSTILE_SECRET_KEY`.
- Enable HTTP/3.
- Enable Brotli.
- Create cache bypass rules for:

```text
/api/*
/admin/*
```

## 1.9 Sentry

Required actions:

- Create web project.
- Create admin project or environment separation.
- Configure `SENTRY_DSN`.
- Configure source maps if desired.
- Add release tracking.
- Test error capture.

---

# 2. Environment Variables

Use:

```text
.env.example
```

Also see:

```text
docs/security/environment-variable-catalog.md
docs/hardening/environment-secrets-verification.md
```

Minimum production groups:

## Web

- App URLs.
- Database URL.
- Sanity config.
- Cloudinary config.
- Resend config.
- Upstash config.
- Turnstile config.
- Sentry config.
- PII encryption keys.
- CSRF secret.
- Form intent secret.

## Admin

- App URLs.
- Database URL.
- Supabase Auth config.
- Sentry config.

## Studio

- Sanity project ID.
- Dataset.
- Studio auth configuration.

Secret generation helper:

```bash
pnpm secrets:generate
```

Never commit generated values.

---

# 3. Database Connection Process

## Step 1 — Validate Prisma

```bash
DATABASE_URL="..." pnpm --filter @bestone/database db:validate
```

## Step 2 — Generate Prisma Client

```bash
DATABASE_URL="..." pnpm --filter @bestone/database db:generate
```

## Step 3 — Run Migration

```bash
DATABASE_URL="..." pnpm --filter @bestone/database db:migrate
```

## Step 4 — Seed Operational Data

Update seed data with real Sanity property IDs, then run seed process.

Required seed records:

- Properties.
- Property operational configs.
- Recipient groups.
- Initial Super Admin profile.
- Property admin access.
- Inquiry routing defaults.

---

# 4. CMS Connection Process

1. Configure Sanity environment variables in Vercel.
2. Deploy Sanity Studio.
3. Create Brand Settings singleton.
4. Create property content.
5. Create room content.
6. Create stories and legal pages.
7. Confirm public pages render CMS data.
8. Confirm fallback mock data is no longer needed for production pages.
9. Configure revalidation webhook.
10. Test signed webhook.

Webhook route:

```text
POST /api/revalidate
```

---

# 5. Media Connection Process

1. Upload final media to Cloudinary.
2. Confirm naming and folder taxonomy.
3. Store Cloudinary public IDs or URLs in Sanity.
4. Replace placeholder visual blocks with real image components.
5. Use `apps/web/lib/media/cloudinary.ts` presets.
6. Verify image alt text.
7. Verify LCP hero image performance.
8. Verify gallery performance.

---

# 6. Email Connection Process

1. Verify sending domain in Resend.
2. Add production API key to Vercel.
3. Implement dispatch process for queued `EmailNotification` rows.
4. Send test guest confirmation.
5. Send test staff notification.
6. Confirm delivery status logging.
7. Confirm email copy is brand-approved.

---

# 7. Admin Auth Connection Process

1. Configure Supabase Auth.
2. Enable MFA.
3. Create auth middleware.
4. Resolve Supabase user to `AdminUserProfile`.
5. Check active profile.
6. Check MFA status.
7. Check RBAC action permission.
8. Check property access.
9. Protect all admin routes.
10. Log admin session events.

Required before production:

```text
No admin route may rely on mock auth.
```

---

# 8. Inquiry Productionization Process

1. Run database migration.
2. Configure encryption keys.
3. Configure CSRF/form intent secrets.
4. Configure Turnstile.
5. Replace in-memory rate limiter with Upstash Redis.
6. Test valid inquiry.
7. Confirm PII encrypted in database.
8. Confirm duplicate detection.
9. Confirm honeypot fake success.
10. Confirm time-on-page fake success.
11. Confirm staff/guest email queue records.
12. Confirm email dispatch.
13. Confirm admin dashboard can view inquiry through authorized path.

---

# 9. Deployment Order

## Staging

1. Provision staging services.
2. Add staging environment variables.
3. Deploy Studio to staging.
4. Deploy web to staging.
5. Deploy admin to staging.
6. Run migrations.
7. Seed staging data.
8. Enter CMS content.
9. Run smoke tests.
10. Run security tests.
11. Run accessibility tests.
12. Run brand review.

## Production

1. Freeze staging branch/content.
2. Provision production services.
3. Add production environment variables.
4. Run production migration.
5. Deploy Studio.
6. Deploy web.
7. Deploy admin.
8. Configure DNS.
9. Configure Cloudflare.
10. Run production smoke tests.
11. Submit sitemap.
12. Monitor Sentry/logs.
13. Keep rollback plan ready.

---

# 10. Final Go-Live Checklist

- [ ] Web production build passes.
- [ ] Admin production build passes.
- [ ] Studio build passes.
- [ ] Database migrated.
- [ ] Admin auth/MFA works.
- [ ] CMS content published.
- [ ] Cloudinary images render.
- [ ] Inquiry form submits.
- [ ] PII encrypted.
- [ ] Email notifications send.
- [ ] Admin can view inquiry.
- [ ] Unauthorized admin access blocked.
- [ ] Rate limits work.
- [ ] Turnstile works.
- [ ] Revalidation webhook works.
- [ ] Sentry captures errors.
- [ ] Lighthouse reviewed.
- [ ] Accessibility reviewed.
- [ ] No-IBE audit passes.
- [ ] `/dev/design-system` removed or protected.
- [ ] Rollback deployment identified.

---

# 11. Explicit No-IBE Deployment Rule

Before deployment, verify:

- No IBE credentials exist.
- No booking API exists.
- No live availability endpoint exists.
- No live rate endpoint exists.
- No payment route exists.
- No booking confirmation copy exists.
- Reserve CTAs route only to inquiry flow.

Phase 1 remains a manual inquiry platform.
