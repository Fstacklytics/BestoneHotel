import { createClient, type SanityClient } from '@sanity/client';

export interface SanityClientStatus {
  configured: boolean;
  reason?: string;
}

export function getSanityClientStatus(): SanityClientStatus {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return { configured: false, reason: 'NEXT_PUBLIC_SANITY_PROJECT_ID is missing.' };
  }

  if (!process.env.NEXT_PUBLIC_SANITY_DATASET) {
    return { configured: false, reason: 'NEXT_PUBLIC_SANITY_DATASET is missing.' };
  }

  return { configured: true };
}

export function createBestoneSanityClient(): SanityClient | null {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

  if (!projectId || !dataset) {
    return null;
  }

  return createClient({
    projectId,
    dataset,
    apiVersion: '2026-06-13',
    useCdn: process.env.NEXT_PUBLIC_APP_ENV !== 'development',
    ...(process.env.SANITY_API_READ_TOKEN ? { token: process.env.SANITY_API_READ_TOKEN } : {}),
    perspective: 'published',
  });
}

export async function fetchFromSanity<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T | null> {
  const client = createBestoneSanityClient();

  if (!client) {
    return null;
  }

  return client.fetch<T>(query, params);
}
