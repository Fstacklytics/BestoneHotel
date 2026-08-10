import { notFound } from 'next/navigation';
import { EmptyState, PageShell } from '@bestone/ui';
import { getDiningVenuesByPropertySlug, getPropertyBySlug } from '@/lib/services';

export const revalidate = 120;

export default async function DiningPage({
  params,
}: Readonly<{ params: { propertySlug: string } }>) {
  try {
    const [property, venues] = await Promise.all([
      getPropertyBySlug(params.propertySlug),
      getDiningVenuesByPropertySlug(params.propertySlug),
    ]);

    return (
      <main>
        <PageShell
          eyebrow={property.displayName}
          title="Dining."
          description="Static dining information only. Please contact the property team for dining arrangements."
        />
        <section className="mx-auto max-w-6xl px-6 pb-24 md:px-10">
          {venues.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {venues.map((venue) => (
                <article
                  key={venue.id}
                  className="border border-border-subtle bg-surface-elevated p-8"
                >
                  <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">
                    {venue.cuisineType}
                  </p>
                  <h2 className="mt-4 font-display text-4xl tracking-[-0.025em]">{venue.name}</h2>
                  <p className="mt-4 text-base leading-7 text-text-secondary">
                    {venue.shortDescription}
                  </p>
                  <p className="mt-6 text-xs uppercase tracking-[0.16em] text-text-secondary">
                    {venue.mealPeriods.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Dining details are being prepared"
              description="The property team is curating dining content for this page."
            />
          )}
        </section>
      </main>
    );
  } catch {
    notFound();
  }
}
