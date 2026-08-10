import { z } from 'zod';

export const preferredContactMethodSchema = z.enum(['email', 'phone', 'whatsapp']);

export const stayDetailsSchema = z
  .object({
    checkInDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    checkOutDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    adults: z.number().int().min(1).max(20),
    children: z.number().int().min(0).max(20),
    childrenAges: z.array(z.number().int().min(0).max(17)).default([]),
    specialOccasion: z.string().max(100).optional(),
    specialRequests: z.string().max(2000).optional(),
    budgetIndicator: z.string().max(100).optional(),
    packageInterest: z.array(z.string().max(100)).max(10).default([]),
  })
  .superRefine((value, context) => {
    const checkIn = new Date(`${value.checkInDate}T00:00:00.000Z`);
    const checkOut = new Date(`${value.checkOutDate}T00:00:00.000Z`);

    if (Number.isNaN(checkIn.getTime()) || Number.isNaN(checkOut.getTime())) {
      context.addIssue({ code: z.ZodIssueCode.custom, message: 'Stay dates must be valid.' });
      return;
    }

    if (checkOut <= checkIn) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['checkOutDate'],
        message: 'Departure must be after arrival.',
      });
    }

    if (value.childrenAges.length !== value.children) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['childrenAges'],
        message: 'Children ages must match the number of children.',
      });
    }
  });

export const guestInquiryProfileSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z
    .string()
    .trim()
    .email()
    .max(254)
    .transform((value) => value.toLowerCase()),
  phone: z.string().trim().min(7).max(30).optional(),
  countryCode: z
    .string()
    .length(2)
    .transform((value) => value.toUpperCase()),
  preferredContactMethod: preferredContactMethodSchema,
  preferredContactTime: z.string().trim().max(100).optional(),
});

export const inquirySubmissionSchema = z.object({
  propertyId: z.string().uuid(),
  targetRoomSanityId: z.string().min(1).max(128).optional(),
  targetRoomName: z.string().max(160).optional(),
  guest: guestInquiryProfileSchema,
  stayDetails: stayDetailsSchema,
  gdprConsent: z.literal(true),
  marketingOptIn: z.boolean().default(false),
  formIntent: z.string().min(32),
  csrfToken: z.string().min(32),
  turnstileToken: z.string().min(1).optional(),
  honeypot: z.string().max(0).default(''),
});

export type InquirySubmissionInput = z.infer<typeof inquirySubmissionSchema>;
