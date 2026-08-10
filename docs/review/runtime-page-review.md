# Runtime Page Review — Bestone Hotel

## Date

2026-06-13

## Environment

The web and admin apps were built and run locally in the sandbox using production Next.js start commands.

## Commands Executed

```bash
npx pnpm@9.15.0 install
DATABASE_URL='postgresql://user:password@localhost:5432/bestone' npx pnpm@9.15.0 --filter @bestone/database db:validate
DATABASE_URL='postgresql://user:password@localhost:5432/bestone' npx pnpm@9.15.0 --filter @bestone/database db:generate
DATABASE_URL='postgresql://user:password@localhost:5432/bestone' npx pnpm@9.15.0 --filter @bestone/web type-check
DATABASE_URL='postgresql://user:password@localhost:5432/bestone' npx pnpm@9.15.0 --filter @bestone/admin type-check
DATABASE_URL='postgresql://user:password@localhost:5432/bestone' npx pnpm@9.15.0 --filter @bestone/web build
DATABASE_URL='postgresql://user:password@localhost:5432/bestone' npx pnpm@9.15.0 --filter @bestone/admin build
```

## Build Results

| App                      | Result                             |
| ------------------------ | ---------------------------------- |
| Web                      | Passed                             |
| Admin                    | Passed                             |
| Database Prisma validate | Passed                             |
| Prisma client generate   | Passed                             |
| Web type-check           | Passed after strict optional fixes |
| Admin type-check         | Passed                             |

## Web Routes Reviewed via Runtime HTTP

| Route                                                 | HTTP | Primary Heading                                 |
| ----------------------------------------------------- | ---: | ----------------------------------------------- |
| `/`                                                   |  200 | A quieter expression of luxury hospitality.     |
| `/collection`                                         |  200 | The Bestone collection.                         |
| `/hotels/bestone-aspen`                               |  200 | Bestone Aspen                                   |
| `/hotels/bestone-aspen/rooms-and-suites`              |  200 | Rooms and suites.                               |
| `/hotels/bestone-aspen/rooms-and-suites/summit-suite` |  200 | The Summit Suite                                |
| `/hotels/bestone-aspen/dining`                        |  200 | Dining.                                         |
| `/hotels/bestone-aspen/experiences`                   |  200 | Experiences.                                    |
| `/hotels/bestone-aspen/gallery`                       |  200 | Gallery.                                        |
| `/reserve`                                            |  200 | Begin a personal inquiry.                       |
| `/stories`                                            |  200 | Editorial journeys from the Bestone collection. |
| `/dev/design-system`                                  |  200 | Bestone design system foundation.               |

## Admin Routes Reviewed via Runtime HTTP

| Route                | HTTP | Primary Heading             |
| -------------------- | ---: | --------------------------- |
| `/login`             |  200 | Secure sign in.             |
| `/mfa`               |  200 | Verify access.              |
| `/dashboard`         |  200 | Reservations dashboard.     |
| `/inquiries`         |  200 | Manual inquiry management.  |
| `/inquiries/inq-001` |  200 | BES-2026-004721             |
| `/users`             |  200 | Admin users.                |
| `/exports`           |  200 | Controlled inquiry exports. |
| `/audit`             |  200 | Audit log viewer.           |
| `/settings`          |  200 | Operational settings.       |

## Inquiry Form Intent Endpoint

Route tested:

```text
/api/inquiries/form-intent?propertySlug=bestone-aspen&roomSlug=summit-suite
```

Result:

- Returned `csrfToken`.
- Returned `formIntent`.
- Returned dynamic `honeypotFieldName` beginning with `bestone_`.
- Returned `expiresAt`.
- Set CSRF cookie.

## Captured Artifacts

Runtime HTML snapshots were saved under:

```text
review-artifacts/
```

API form-intent artifacts were saved under:

```text
review-artifacts/api/
```

## Observations

1. Public and admin apps successfully build and run.
2. Public route structure is functional.
3. Admin route structure is functional.
4. Manual inquiry language is visible in the reserve flow.
5. Design-system reference route is available and must be protected or removed before production.
6. Form-intent security endpoint works with local generated secret values.
7. Real inquiry POST was not submitted because no live PostgreSQL instance is connected in this sandbox.

## Remaining Manual Review

A true visual review still requires opening the routes in a browser. The sandbox runtime test verifies server rendering and route health, not pixel-level brand approval.
