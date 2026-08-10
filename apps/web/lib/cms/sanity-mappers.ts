import type {
  DiningVenueSummary,
  ExperienceSummary,
  GalleryCollectionSummary,
  PropertySummary,
  RoomSuiteSummary,
  StorySummary,
} from '@bestone/types';

export function isPropertySummary(value: unknown): value is PropertySummary {
  const candidate = value as Partial<PropertySummary> | null;
  return Boolean(
    candidate?.id && candidate.slug && candidate.displayName && candidate.visualIdentity,
  );
}

export function isRoomSuiteSummary(value: unknown): value is RoomSuiteSummary {
  const candidate = value as Partial<RoomSuiteSummary> | null;
  return Boolean(candidate?.id && candidate.slug && candidate.name && candidate.propertySanityId);
}

export function isStorySummary(value: unknown): value is StorySummary {
  const candidate = value as Partial<StorySummary> | null;
  return Boolean(candidate?.id && candidate.slug && candidate.title && candidate.heroImage);
}

export function filterPropertySummaries(values: unknown[] | null): PropertySummary[] | null {
  if (!values) {
    return null;
  }

  return values.filter(isPropertySummary);
}

export function filterRoomSummaries(values: unknown[] | null): RoomSuiteSummary[] | null {
  if (!values) {
    return null;
  }

  return values.filter(isRoomSuiteSummary);
}

export function filterStorySummaries(values: unknown[] | null): StorySummary[] | null {
  if (!values) {
    return null;
  }

  return values.filter(isStorySummary);
}

export function isDiningVenueSummary(value: unknown): value is DiningVenueSummary {
  const candidate = value as Partial<DiningVenueSummary> | null;
  return Boolean(candidate?.id && candidate.propertySlug && candidate.slug && candidate.name);
}

export function isExperienceSummary(value: unknown): value is ExperienceSummary {
  const candidate = value as Partial<ExperienceSummary> | null;
  return Boolean(candidate?.id && candidate.propertySlug && candidate.slug && candidate.name);
}

export function isGalleryCollectionSummary(value: unknown): value is GalleryCollectionSummary {
  const candidate = value as Partial<GalleryCollectionSummary> | null;
  return Boolean(
    candidate?.id && candidate.propertySlug && candidate.title && Array.isArray(candidate.images),
  );
}

export function filterDiningVenueSummaries(values: unknown[] | null): DiningVenueSummary[] | null {
  if (!values) {
    return null;
  }

  return values.filter(isDiningVenueSummary);
}

export function filterExperienceSummaries(values: unknown[] | null): ExperienceSummary[] | null {
  if (!values) {
    return null;
  }

  return values.filter(isExperienceSummary);
}

export function filterGalleryCollectionSummaries(
  values: unknown[] | null,
): GalleryCollectionSummary[] | null {
  if (!values) {
    return null;
  }

  return values.filter(isGalleryCollectionSummary);
}
