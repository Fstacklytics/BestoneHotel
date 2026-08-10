import { PageShell, EditorialSection } from '@bestone/ui';
import { notFound } from 'next/navigation';
import { getPropertyBySlug } from '@/lib/services';

export const revalidate = 120;

export default async function WellnessPage({
  params,
}: Readonly<{ params: { propertySlug: string } }>) {
  try {
    const property = await getPropertyBySlug(params.propertySlug);
    return (
      <main>
        <PageShell
          eyebrow={property.displayName}
          title="Wellness."
          description="A property-specific wellness narrative will be curated through Sanity."
        />
        <EditorialSection
          eyebrow="Phase 1"
          title="Wellness inquiries remain personal."
          body="Spa and wellness details are presented as static editorial content. Scheduling is handled directly by the property team."
        />
      </main>
    );
  } catch {
    notFound();
  }
}
