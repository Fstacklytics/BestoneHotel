import test from 'node:test';
import assert from 'node:assert/strict';
import { inquirySubmissionSchema, updateInquiryStatusSchema, internalNoteSchema } from '../src';

test('inquirySubmissionSchema accepts valid submission payload', () => {
  const validPayload = {
    propertyId: '12345678-1234-1234-1234-123456789abc',
    guest: {
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'Jane.Doe@Example.com',
      phone: '+1 555 123 4567',
      countryCode: 'us',
      preferredContactMethod: 'email',
    },
    stayDetails: {
      checkInDate: '2026-09-01',
      checkOutDate: '2026-09-05',
      adults: 2,
      children: 0,
      childrenAges: [],
    },
    gdprConsent: true,
    formIntent: 'intent-signature-long-token-32-chars-minimum',
    csrfToken: 'csrf-token-long-secret-32-chars-minimum',
  };

  const result = inquirySubmissionSchema.safeParse(validPayload);
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.guest.email, 'jane.doe@example.com');
    assert.equal(result.data.guest.countryCode, 'US');
  }
});

test('inquirySubmissionSchema rejects check-out before check-in', () => {
  const invalidDates = {
    propertyId: '12345678-1234-1234-1234-123456789abc',
    guest: {
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane@example.com',
      countryCode: 'US',
      preferredContactMethod: 'email',
    },
    stayDetails: {
      checkInDate: '2026-09-10',
      checkOutDate: '2026-09-05',
      adults: 2,
      children: 0,
      childrenAges: [],
    },
    gdprConsent: true,
    formIntent: 'intent-signature-long-token-32-chars-minimum',
    csrfToken: 'csrf-token-long-secret-32-chars-minimum',
  };

  const result = inquirySubmissionSchema.safeParse(invalidDates);
  assert.equal(result.success, false);
});

test('inquirySubmissionSchema rejects missing GDPR consent', () => {
  const noConsent = {
    propertyId: '12345678-1234-1234-1234-123456789abc',
    guest: {
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane@example.com',
      countryCode: 'US',
      preferredContactMethod: 'email',
    },
    stayDetails: {
      checkInDate: '2026-09-01',
      checkOutDate: '2026-09-05',
      adults: 2,
      children: 0,
      childrenAges: [],
    },
    gdprConsent: false,
    formIntent: 'intent-signature-long-token-32-chars-minimum',
    csrfToken: 'csrf-token-long-secret-32-chars-minimum',
  };

  const result = inquirySubmissionSchema.safeParse(noConsent);
  assert.equal(result.success, false);
});

test('admin schemas validate status updates and internal notes', () => {
  const validStatusUpdate = {
    inquiryId: '12345678-1234-1234-1234-123456789abc',
    nextStatus: 'under_review',
    reason: 'Reviewing guest room preferences.',
  };
  assert.equal(updateInquiryStatusSchema.safeParse(validStatusUpdate).success, true);

  const validNote = {
    inquiryId: '12345678-1234-1234-1234-123456789abc',
    note: 'Spoke with guest regarding presidential suite availability.',
  };
  assert.equal(internalNoteSchema.safeParse(validNote).success, true);
});
