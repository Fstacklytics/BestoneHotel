import { PageShell } from '@bestone/ui';
import { InquiryFormShell } from '@/components/cta/inquiry-form-shell';
import { getAllProperties } from '@/lib/services';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ReservePage() {
  const properties = await getAllProperties();

  return (
    <main>
      <PageShell
        eyebrow="Reserve"
        title="Begin a personal inquiry."
        description="Phase 1 captures secure manual inquiries only. No live booking, payment, or availability engine is used."
      />
      <section className="px-6 pb-24 md:px-10">
        <InquiryFormShell properties={properties} />
      </section>
    </main>
  );
}
