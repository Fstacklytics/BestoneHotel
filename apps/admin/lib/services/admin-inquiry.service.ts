import type { AdminProfile, InquiryStatus } from '@bestone/types';
import { hasPropertyAccess } from '@bestone/security';
import { mockAdminInquiries } from '../mocks/admin-data';
import type { AdminInquiryDetail, AdminInquiryListItem } from '../types/admin-inquiry';
import { MockServiceError, simulateLatency } from './simulated-latency';

export interface AdminInquiryFilter {
  status?: InquiryStatus;
  propertyId?: string;
  search?: string;
}

function canSeeInquiry(profile: AdminProfile, inquiry: AdminInquiryListItem): boolean {
  return hasPropertyAccess(profile, inquiry.propertyId);
}

export async function listMockAdminInquiries(
  profile: AdminProfile,
  filter: AdminInquiryFilter = {},
): Promise<AdminInquiryListItem[]> {
  await simulateLatency();

  return mockAdminInquiries.filter((inquiry) => {
    if (!canSeeInquiry(profile, inquiry)) {
      return false;
    }

    if (filter.status && inquiry.status !== filter.status) {
      return false;
    }

    if (filter.propertyId && inquiry.propertyId !== filter.propertyId) {
      return false;
    }

    if (filter.search) {
      const normalizedSearch = filter.search.toLowerCase();
      return (
        inquiry.referenceNumber.toLowerCase().includes(normalizedSearch) ||
        inquiry.guestDisplayName.toLowerCase().includes(normalizedSearch)
      );
    }

    return true;
  });
}

export async function getMockAdminInquiryDetail(
  profile: AdminProfile,
  inquiryId: string,
): Promise<AdminInquiryDetail> {
  await simulateLatency();
  const inquiry = mockAdminInquiries.find((candidate) => candidate.id === inquiryId);

  if (!inquiry) {
    throw new MockServiceError(`Inquiry not found: ${inquiryId}`);
  }

  if (!canSeeInquiry(profile, inquiry)) {
    throw new MockServiceError('Current admin profile is not authorized to view this inquiry.');
  }

  return inquiry;
}
