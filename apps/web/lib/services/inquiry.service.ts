import type { InquiryReferenceResponse, InquirySubmissionDraft } from '@bestone/types';
import { simulateLatency } from './simulated-latency';

export async function submitMockInquiry(
  draft: InquirySubmissionDraft,
): Promise<InquiryReferenceResponse> {
  await simulateLatency({ minMs: 500, maxMs: 900 });

  const year = new Date().getFullYear();
  const deterministicFragment = draft.guest.email
    .split('')
    .reduce((sum, character) => sum + character.charCodeAt(0), 0)
    .toString()
    .padStart(6, '0')
    .slice(-6);

  return {
    referenceNumber: `BES-${year}-${deterministicFragment}`,
    status: 'submitted',
    duplicate: false,
  };
}
