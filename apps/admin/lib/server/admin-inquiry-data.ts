import { hasPropertyAccess } from '@bestone/security';
import { prisma } from '@bestone/database';
import type { AdminProfile } from '@bestone/types';
import type { AdminInquiryListItem } from '../types/admin-inquiry';

export async function listPrismaAdminInquiries(
  profile: AdminProfile,
): Promise<AdminInquiryListItem[]> {
  const propertyFilter = profile.role === 'super_admin' ? undefined : profile.assignedPropertyIds;

  const inquiries = await prisma.reservationInquiry.findMany({
    where: {
      ...(propertyFilter ? { propertyId: { in: propertyFilter } } : {}),
    },
    include: { property: true },
    orderBy: { submittedAt: 'desc' },
    take: 100,
  });

  return inquiries
    .filter((inquiry) => hasPropertyAccess(profile, inquiry.propertyId))
    .map((inquiry) => ({
      id: inquiry.id,
      referenceNumber: inquiry.referenceNumber,
      guestDisplayName: 'Encrypted guest',
      propertyId: inquiry.propertyId,
      propertyDisplayName: inquiry.property.displayName,
      ...(inquiry.targetRoomName ? { targetRoomName: inquiry.targetRoomName } : {}),
      status: inquiry.status,
      checkInDate: inquiry.checkInDate.toISOString().slice(0, 10),
      checkOutDate: inquiry.checkOutDate.toISOString().slice(0, 10),
      nights: inquiry.nights,
      adults: inquiry.adults,
      children: inquiry.children,
      submittedAt: inquiry.submittedAt.toISOString(),
      ...(inquiry.assignedToAdminUserId ? { assignedToDisplayName: 'Assigned agent' } : {}),
    }));
}
