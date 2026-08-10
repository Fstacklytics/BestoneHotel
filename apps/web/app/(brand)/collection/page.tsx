import { PageShell } from '@bestone/ui';
import { PropertyCard } from '@/components/property/property-card';
import { getAllProperties } from '@/lib/services';

export const revalidate = 120;

export default async function CollectionPage() {
  const properties = await getAllProperties();

  return (
    <main>
      <PageShell
        eyebrow="Collection"
        title="The Bestone collection."
        description="A multi-property hospitality collection presented through editorial context rather than booking-engine templates."
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 md:grid-cols-3 md:px-10">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </section>
    </main>
  );
}
