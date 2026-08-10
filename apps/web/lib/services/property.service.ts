import type { PropertySummary } from '@bestone/types';
import {
  allPropertiesQuery,
  fetchFromSanity,
  filterPropertySummaries,
  isPropertySummary,
  propertyBySlugQuery,
} from '@/lib/cms';
import { mockProperties } from '../mocks/content-data';
import { MockServiceError, simulateLatency } from './simulated-latency';

async function getCmsProperties(): Promise<PropertySummary[] | null> {
  const cmsProperties = await fetchFromSanity<unknown[]>(allPropertiesQuery);
  return filterPropertySummaries(cmsProperties);
}

export async function getAllProperties(): Promise<PropertySummary[]> {
  const cmsProperties = await getCmsProperties();

  if (cmsProperties && cmsProperties.length > 0) {
    return cmsProperties;
  }

  await simulateLatency();
  return mockProperties;
}

export async function getActiveProperties(): Promise<PropertySummary[]> {
  const properties = await getAllProperties();
  return properties.filter((property) => property.status === 'active');
}

export async function getPropertyBySlug(slug: string): Promise<PropertySummary> {
  const cmsProperty = await fetchFromSanity<unknown>(propertyBySlugQuery, { slug });

  if (isPropertySummary(cmsProperty)) {
    return cmsProperty;
  }

  await simulateLatency();
  const property = mockProperties.find((candidate) => candidate.slug === slug);

  if (!property) {
    throw new MockServiceError(`Property not found for slug: ${slug}`);
  }

  return property;
}

export async function getPropertyBySanityId(sanityId: string): Promise<PropertySummary> {
  const properties = await getAllProperties();
  const property = properties.find((candidate) => candidate.sanityId === sanityId);

  if (!property) {
    throw new MockServiceError(`Property not found for Sanity ID: ${sanityId}`);
  }

  return property;
}
