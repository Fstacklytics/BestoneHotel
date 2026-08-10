import type { StorySummary } from '@bestone/types';
import {
  featuredStoryQuery,
  fetchFromSanity,
  filterStorySummaries,
  isStorySummary,
  storiesQuery,
  storyBySlugQuery,
} from '@/lib/cms';
import { mockStories } from '../mocks/content-data';
import { MockServiceError, simulateLatency } from './simulated-latency';

export async function getStories(): Promise<StorySummary[]> {
  const cmsStories = await fetchFromSanity<unknown[]>(storiesQuery);
  const mappedStories = filterStorySummaries(cmsStories);

  if (mappedStories && mappedStories.length > 0) {
    return mappedStories;
  }

  await simulateLatency();
  return mockStories;
}

export async function getFeaturedStory(): Promise<StorySummary> {
  const cmsStory = await fetchFromSanity<unknown>(featuredStoryQuery);

  if (isStorySummary(cmsStory)) {
    return cmsStory;
  }

  await simulateLatency();
  const [featuredStory] = mockStories;

  if (!featuredStory) {
    throw new MockServiceError('No featured story is available.');
  }

  return featuredStory;
}

export async function getStoryBySlug(slug: string): Promise<StorySummary> {
  const cmsStory = await fetchFromSanity<unknown>(storyBySlugQuery, { slug });

  if (isStorySummary(cmsStory)) {
    return cmsStory;
  }

  await simulateLatency();
  const story = mockStories.find((candidate) => candidate.slug === slug);

  if (!story) {
    throw new MockServiceError(`Story not found: ${slug}`);
  }

  return story;
}
