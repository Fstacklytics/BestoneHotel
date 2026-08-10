# Cloudinary Media Pipeline — Bestone Hotel

## Implemented Location

```text
apps/web/lib/media/cloudinary.ts
```

## Purpose

This helper centralizes Cloudinary delivery URL generation so page components do not hardcode transformation strings.

## Presets

| Preset      | Use                              |
| ----------- | -------------------------------- |
| `hero`      | Large cinematic hero images.     |
| `card`      | Property, room, and story cards. |
| `gallery`   | Large gallery images.            |
| `thumbnail` | Small responsive thumbnails.     |
| `lqip`      | Low-quality blur placeholders.   |

## Future Integration

Future image components should use this helper with Sanity/Cloudinary media metadata.

## No-PII Rule

Cloudinary must store public editorial media only. No guest PII, documents, inquiry attachments, or operational exports should be uploaded to Cloudinary in Phase 1.
