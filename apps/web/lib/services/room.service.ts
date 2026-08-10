import type { RoomSuiteSummary } from '@bestone/types';
import {
  fetchFromSanity,
  filterRoomSummaries,
  isRoomSuiteSummary,
  roomByPropertyAndSlugQuery,
  roomsByPropertySlugQuery,
} from '@/lib/cms';
import { mockProperties, mockRooms } from '../mocks/content-data';
import { MockServiceError, simulateLatency } from './simulated-latency';

export async function getRoomsByPropertySlug(propertySlug: string): Promise<RoomSuiteSummary[]> {
  const cmsRooms = await fetchFromSanity<unknown[]>(roomsByPropertySlugQuery, { propertySlug });
  const mappedRooms = filterRoomSummaries(cmsRooms);

  if (mappedRooms && mappedRooms.length > 0) {
    return mappedRooms;
  }

  await simulateLatency();
  const property = mockProperties.find((candidate) => candidate.slug === propertySlug);

  if (!property) {
    throw new MockServiceError(`Cannot load rooms for unknown property: ${propertySlug}`);
  }

  return mockRooms.filter((room) => room.propertySanityId === property.sanityId);
}

export async function getRoomByPropertyAndSlug(
  propertySlug: string,
  roomSlug: string,
): Promise<RoomSuiteSummary> {
  const cmsRoom = await fetchFromSanity<unknown>(roomByPropertyAndSlugQuery, {
    propertySlug,
    roomSlug,
  });

  if (isRoomSuiteSummary(cmsRoom)) {
    return cmsRoom;
  }

  await simulateLatency();
  const property = mockProperties.find((candidate) => candidate.slug === propertySlug);

  if (!property) {
    throw new MockServiceError(`Cannot load room for unknown property: ${propertySlug}`);
  }

  const room = mockRooms.find(
    (candidate) => candidate.propertySanityId === property.sanityId && candidate.slug === roomSlug,
  );

  if (!room) {
    throw new MockServiceError(`Room not found: ${roomSlug}`);
  }

  return room;
}

export async function getFeaturedRoomsByPropertySlug(
  propertySlug: string,
): Promise<RoomSuiteSummary[]> {
  const rooms = await getRoomsByPropertySlug(propertySlug);
  return rooms.slice(0, 3);
}
