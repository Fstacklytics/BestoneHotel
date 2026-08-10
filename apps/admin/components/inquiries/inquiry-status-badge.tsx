import { Badge } from '@bestone/ui';
import type { InquiryStatus } from '@bestone/types';

const toneByStatus: Record<InquiryStatus, 'neutral' | 'accent' | 'success' | 'warning' | 'error'> =
  {
    submitted: 'accent',
    acknowledged: 'neutral',
    under_review: 'warning',
    responded: 'success',
    awaiting_guest: 'warning',
    converted: 'success',
    lost: 'neutral',
    duplicate: 'neutral',
    spam: 'error',
  };

export function InquiryStatusBadge({ status }: { status: InquiryStatus }) {
  return <Badge tone={toneByStatus[status]}>{status.replaceAll('_', ' ')}</Badge>;
}
