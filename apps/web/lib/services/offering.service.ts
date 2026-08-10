import type { DiningVenueSummary, ExperienceSummary } from '@bestone/types';
import {
  diningVenuesByPropertySlugQuery,
  experiencesByPropertySlugQuery,
  fetchFromSanity,
  filterDiningVenueSummaries,
  filterExperienceSummaries,
} from '@/lib/cms';
import { mockDiningVenues, mockExperiences } from '../mocks/content-data';
import { simulateLatency } from './simulated-latency';

export async function getDiningVenuesByPropertySlug(
  propertySlug: string,
): Promise<DiningVenueSummary[]> {
  const cmsVenues = await fetchFromSanity<unknown[]>(diningVenuesByPropertySlugQuery, {
    propertySlug,
  });
  const mappedVenues = filterDiningVenueSummaries(cmsVenues);

  if (mappedVenues && mappedVenues.length > 0) {
    return mappedVenues;
  }

  await simulateLatency();
  return mockDiningVenues.filter((venue) => venue.propertySlug === propertySlug);
}

export async function getExperiencesByPropertySlug(
  propertySlug: string,
): Promise<ExperienceSummary[]> {
  const cmsExperiences = await fetchFromSanity<unknown[]>(experiencesByPropertySlugQuery, {
    propertySlug,
  });
  const mappedExperiences = filterExperienceSummaries(cmsExperiences);

  if (mappedExperiences && mappedExperiences.length > 0) {
    return mappedExperiences;
  }

  await simulateLatency();
  return mockExperiences.filter((experience) => experience.propertySlug === propertySlug);
}
