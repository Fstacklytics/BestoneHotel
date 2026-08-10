# CMS Revalidation Webhook — Bestone Hotel

## Route

```text
POST /api/revalidate
```

## Implemented File

```text
apps/web/app/api/revalidate/route.ts
```

## Security

The route validates HMAC-SHA256 signatures using:

```text
SANITY_REVALIDATE_SECRET
```

Supported signature headers:

- `x-sanity-signature`
- `sanity-webhook-signature`

## Revalidation Behavior

The webhook revalidates based on Sanity document type:

| Type                           | Behavior                                                   |
| ------------------------------ | ---------------------------------------------------------- |
| `brandSettings`                | Homepage, collection, hotels index.                        |
| `property`                     | Homepage, collection, hotels index, property routes.       |
| `roomSuite`                    | Property landing and room catalog.                         |
| `story`                        | Homepage, stories index, story detail.                     |
| Property-scoped offering types | Property landing and relevant content through content tag. |

## No-IBE Boundary

The webhook does not trigger external system synchronization. It does not call booking, rate, availability, PMS, GDS, or IBE systems.
