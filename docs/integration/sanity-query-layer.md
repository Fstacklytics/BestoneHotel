# Sanity Query Layer — Bestone Hotel

## Implemented Location

```text
apps/web/lib/cms
```

## Files

| File                | Purpose                                                              |
| ------------------- | -------------------------------------------------------------------- |
| `sanity-client.ts`  | Creates the Sanity client when environment variables are configured. |
| `sanity-queries.ts` | GROQ query strings and projections.                                  |
| `sanity-mappers.ts` | Runtime guards for query responses.                                  |
| `index.ts`          | CMS module exports.                                                  |

## Query Coverage

Implemented initial queries for:

- All properties.
- Property by slug.
- Rooms by property slug.
- Room by property and room slug.
- Stories.
- Featured story.
- Story by slug.
- Dining venues by property.
- Experiences by property.
- Gallery collections by property.

## Fallback Behavior

Public services retain mock fallback behavior when:

- Sanity project ID is missing.
- Sanity dataset is missing.
- Sanity returns null.
- Sanity returns malformed records.
- Sanity content has not been populated yet.

This allows development to continue without blocking on CMS data entry.

## Future Hardening

Future passes should add:

- Stronger schema-generated Sanity TypeScript types.
- Query-specific cache tags.
- Preview/draft mode.
- Content validation dashboards.
- Rich Portable Text rendering.
