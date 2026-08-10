export type InquiryStatus =
  | 'submitted'
  | 'acknowledged'
  | 'under_review'
  | 'responded'
  | 'awaiting_guest'
  | 'converted'
  | 'lost'
  | 'duplicate'
  | 'spam';

export type PreferredContactMethod = 'email' | 'phone' | 'whatsapp';

export interface StayDetails {
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
  childrenAges: number[];
  specialOccasion?: string;
  specialRequests?: string;
  budgetIndicator?: string;
  packageInterest: string[];
}

export interface GuestInquiryProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  countryCode: string;
  preferredContactMethod: PreferredContactMethod;
  preferredContactTime?: string;
}

export interface InquirySubmissionDraft {
  propertyId: string;
  targetRoomSanityId?: string;
  targetRoomName?: string;
  guest: GuestInquiryProfile;
  stayDetails: StayDetails;
  gdprConsent: true;
  marketingOptIn: boolean;
}

export interface InquiryReferenceResponse {
  referenceNumber: string;
  status: InquiryStatus;
  duplicate: boolean;
}
