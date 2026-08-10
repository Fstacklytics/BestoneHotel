import { PageShell, EditorialSection } from '@bestone/ui';
import { notFound } from 'next/navigation';
import { ReserveCta } from '@/components/cta/reserve-cta';
import { getPropertyBySlug } from '@/lib/services';

export const revalidate = 120;

export default async function EventsPage({
  params,
}: Readonly<{ params: { propertySlug: string } }>) {
  try {
    const property = await getPropertyBySlug(params.propertySlug);
    return (
      <main>
        <PageShell
          eyebrow={property.displayName}
          title="Events and weddings."
          description="Private events are handled through tailored manual inquiry in Phase 1."
        />
        <EditorialSection
          eyebrow="Gatherings"
          title="Designed around discretion, rhythm, and place."
          body="The future event-space CMS model is ready; this page will be composed from property-specific event content during content integration."
        />
        <ReserveCta propertySlug={property.slug} />
      </main>
    );
  } catch {
    notFound();
  }
}
