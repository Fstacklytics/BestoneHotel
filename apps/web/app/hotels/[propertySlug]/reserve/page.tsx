import { notFound } from 'next/navigation';
import { PageShell } from '@bestone/ui';
import { InquiryFormShell } from '@/components/cta/inquiry-form-shell';
import { getAllProperties, getPropertyBySlug } from '@/lib/services';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function PropertyReservePage({
  params,
  searchParams,
}: Readonly<{ params: { propertySlug: string }; searchParams: { room?: string } }>) {
  try {
    const [properties, property] = await Promise.all([
      getAllProperties(),
      getPropertyBySlug(params.propertySlug),
    ]);

    return (
      <main>
        <PageShell
          eyebrow={property.displayName}
          title="Begin a property inquiry."
          description="Your inquiry will be routed manually to the property reservations team. No booking engine is used in Phase 1."
        />
        <section className="px-6 pb-24 md:px-10">
          <InquiryFormShell
            properties={properties}
            selectedProperty={property}
            selectedRoomSlug={searchParams.room}
          />
        </section>
      </main>
    );
  } catch {
    notFound();
  }
}
