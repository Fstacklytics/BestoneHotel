import type { AdminProfile } from '@bestone/types';
import type { AdminInquiryDetail } from '../types/admin-inquiry';

export const mockAdminProfiles: AdminProfile[] = [
  {
    id: 'admin-super-001',
    supabaseUserId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    email: 'platform.director@bestone.example',
    displayName: 'Amara Njoroge',
    role: 'super_admin',
    isActive: true,
    assignedPropertyIds: []
  },
  {
    id: 'admin-aspen-manager-001',
    supabaseUserId: 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    email: 'aspen.manager@bestone.example',
    displayName: 'Julian Mercer',
    role: 'property_manager',
    isActive: true,
    assignedPropertyIds: ['11111111-1111-4111-8111-111111111111']
  },
  {
    id: 'admin-lamu-agent-001',
    supabaseUserId: 'cccccccc-cccc-4ccc-8ccc-cccccccccccc',
    email: 'lamu.reservations@bestone.example',
    displayName: 'Nadia Barasa',
    role: 'reservations_agent',
    isActive: true,
    assignedPropertyIds: ['22222222-2222-4222-8222-222222222222']
  },
  {
    id: 'admin-content-001',
    supabaseUserId: 'dddddddd-dddd-4ddd-8ddd-dddddddddddd',
    email: 'editorial@bestone.example',
    displayName: 'Clara Wentworth',
    role: 'content_editor',
    isActive: true,
    assignedPropertyIds: []
  }
];

export const mockAdminInquiries: AdminInquiryDetail[] = [
  {
    id: 'inq-001',
    referenceNumber: 'BES-2026-004721',
    guestDisplayName: 'A. Whitmore',
    guestEmailMasked: 'a••••••••@example.com',
    guestPhoneMasked: '+1 ••• ••• 0198',
    countryCode: 'US',
    preferredContactMethod: 'email',
    propertyId: '11111111-1111-4111-8111-111111111111',
    propertyDisplayName: 'Bestone Aspen',
    targetRoomName: 'The Summit Suite',
    status: 'submitted',
    checkInDate: '2026-12-18',
    checkOutDate: '2026-12-24',
    nights: 6,
    adults: 2,
    children: 0,
    submittedAt: '2026-06-13T08:20:00.000Z',
    assignedToDisplayName: 'Julian Mercer',
    specialOccasion: 'Anniversary',
    specialRequestsPreview: 'Guest requested a quiet suite with fireplace and airport transfer assistance.',
    auditEvents: [
      {
        id: 'audit-001',
        action: 'INQUIRY_CREATED',
        actor: 'System',
        occurredAt: '2026-06-13T08:20:00.000Z'
      }
    ]
  },
  {
    id: 'inq-002',
    referenceNumber: 'BES-2026-004722',
    guestDisplayName: 'M. Okafor',
    guestEmailMasked: 'm•••••@example.com',
    countryCode: 'NG',
    preferredContactMethod: 'whatsapp',
    propertyId: '22222222-2222-4222-8222-222222222222',
    propertyDisplayName: 'Bestone Lamu',
    status: 'under_review',
    checkInDate: '2027-01-08',
    checkOutDate: '2027-01-15',
    nights: 7,
    adults: 4,
    children: 2,
    submittedAt: '2026-06-12T15:42:00.000Z',
    assignedToDisplayName: 'Nadia Barasa',
    specialOccasion: 'Family Celebration',
    specialRequestsPreview: 'Guest asked about adjoining villa options for a multi-generational stay.',
    auditEvents: [
      {
        id: 'audit-002',
        action: 'INQUIRY_CREATED',
        actor: 'System',
        occurredAt: '2026-06-12T15:42:00.000Z'
      },
      {
        id: 'audit-003',
        action: 'INQUIRY_STATUS_CHANGED',
        actor: 'Nadia Barasa',
        occurredAt: '2026-06-12T16:10:00.000Z'
      }
    ]
  }
];
