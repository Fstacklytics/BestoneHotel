import type { InquiryStatus } from '@bestone/types';

export interface AdminInquiryListItem {
  id: string;
  referenceNumber: string;
  guestDisplayName: string;
  propertyId: string;
  propertyDisplayName: string;
  targetRoomName?: string;
  status: InquiryStatus;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  adults: number;
  children: number;
  submittedAt: string;
  assignedToDisplayName?: string;
}

export interface AdminInquiryDetail extends AdminInquiryListItem {
  guestEmailMasked: string;
  guestPhoneMasked?: string;
  countryCode: string;
  preferredContactMethod: 'email' | 'phone' | 'whatsapp';
  specialOccasion?: string;
  specialRequestsPreview?: string;
  auditEvents: Array<{
    id: string;
    action: string;
    actor: string;
    occurredAt: string;
  }>;
}
