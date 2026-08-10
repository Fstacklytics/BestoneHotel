import { Card } from '@bestone/ui';
import type { PropertySummary } from '@bestone/types';
import { InquiryFormClient } from '@/components/inquiry/inquiry-form-client';

export function InquiryFormShell({
  properties,
  selectedProperty,
  selectedRoomSlug,
}: {
  properties: PropertySummary[];
  selectedProperty?: PropertySummary | undefined;
  selectedRoomSlug?: string | undefined;
}) {
  return (
    <Card className="mx-auto max-w-4xl space-y-8 p-8 md:p-10">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">
          Secure Manual Inquiry
        </p>
        <h2 className="mt-4 font-display text-4xl tracking-[-0.025em] text-text-primary">
          Tell us how you would like to stay.
        </h2>
        <p className="mt-4 text-base leading-7 text-text-secondary">
          Your inquiry is protected by invisible anti-spam controls, signed form intent, CSRF
          validation, and encrypted storage. No visible CAPTCHA is used by default.
        </p>
      </div>
      <InquiryFormClient
        properties={properties}
        selectedProperty={selectedProperty}
        selectedRoomSlug={selectedRoomSlug}
      />
    </Card>
  );
}
