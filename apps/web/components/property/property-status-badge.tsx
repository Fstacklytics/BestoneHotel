import { Badge } from '@bestone/ui';
import type { PropertyStatus } from '@bestone/types';

export function PropertyStatusBadge({ status }: { status: PropertyStatus }) {
  if (status === 'active') {
    return <Badge tone="accent">Open</Badge>;
  }

  if (status === 'comingSoon') {
    return <Badge tone="warning">Coming Soon</Badge>;
  }

  if (status === 'seasonalClosure') {
    return <Badge tone="neutral">Seasonal Closure</Badge>;
  }

  return <Badge tone="error">Archived</Badge>;
}
