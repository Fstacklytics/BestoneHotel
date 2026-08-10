import type { GalleryCollectionSummary } from '@bestone/types';
import {
  fetchFromSanity,
  filterGalleryCollectionSummaries,
  galleryCollectionsByPropertySlugQuery,
} from '@/lib/cms';
import { mockGalleryCollections } from '../mocks/content-data';
import { simulateLatency } from './simulated-latency';

export async function getGalleryCollectionsByPropertySlug(
  propertySlug: string,
): Promise<GalleryCollectionSummary[]> {
  const cmsCollections = await fetchFromSanity<unknown[]>(galleryCollectionsByPropertySlugQuery, {
    propertySlug,
  });
  const mappedCollections = filterGalleryCollectionSummaries(cmsCollections);

  if (mappedCollections && mappedCollections.length > 0) {
    return mappedCollections;
  }

  await simulateLatency();
  return mockGalleryCollections.filter((collection) => collection.propertySlug === propertySlug);
}
