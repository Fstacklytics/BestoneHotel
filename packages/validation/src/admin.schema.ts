import { z } from 'zod';

export const inquiryStatusSchema = z.enum([
  'submitted',
  'acknowledged',
  'under_review',
  'responded',
  'awaiting_guest',
  'converted',
  'lost',
  'duplicate',
  'spam',
]);

export const updateInquiryStatusSchema = z.object({
  inquiryId: z.string().uuid(),
  nextStatus: inquiryStatusSchema,
  reason: z.string().max(500).optional(),
});

export const internalNoteSchema = z.object({
  inquiryId: z.string().uuid(),
  note: z.string().trim().min(1).max(4000),
});
