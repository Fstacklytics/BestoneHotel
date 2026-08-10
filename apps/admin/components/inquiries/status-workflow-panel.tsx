import { Button, Card, Field, Textarea } from '@bestone/ui';
import type { InquiryStatus } from '@bestone/types';
import { InquiryStatusBadge } from './inquiry-status-badge';

const nextStatuses: InquiryStatus[] = [
  'acknowledged',
  'under_review',
  'responded',
  'awaiting_guest',
  'converted',
  'lost',
];

export function StatusWorkflowPanel({ status }: { status: InquiryStatus }) {
  return (
    <Card className="space-y-6">
      <div>
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-accent-readable">Workflow</p>
        <InquiryStatusBadge status={status} />
      </div>
      <Field label="Next Status" htmlFor="next-status">
        <select
          id="next-status"
          className="min-h-12 w-full border border-border-subtle bg-surface px-4 text-text-primary"
        >
          {nextStatuses.map((nextStatus) => (
            <option key={nextStatus} value={nextStatus}>
              {nextStatus.replaceAll('_', ' ')}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Internal Note" htmlFor="internal-note">
        <Textarea
          id="internal-note"
          placeholder="Add a staff-only note. Real persistence is implemented in the admin API phase."
        />
      </Field>
      <Button type="button">Preview Status Update</Button>
    </Card>
  );
}
