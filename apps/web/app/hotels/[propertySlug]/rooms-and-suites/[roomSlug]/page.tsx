import { notFound } from 'next/navigation';
import { EditorialSection, PageShell } from '@bestone/ui';
import { CtaLink } from '@/components/cta/cta-link';
import { ReserveCta } from '@/components/cta/reserve-cta';
import { getPropertyBySlug, getRoomByPropertyAndSlug } from '@/lib/services';

export const revalidate = 120;

export default async function RoomPage({
  params,
}: Readonly<{ params: { propertySlug: string; roomSlug: string } }>) {
  try {
    const [property, room] = await Promise.all([
      getPropertyBySlug(params.propertySlug),
      getRoomByPropertyAndSlug(params.propertySlug, params.roomSlug),
    ]);

    return (
      <main>
        <PageShell
          eyebrow={property.displayName}
          title={room.name}
          description={room.shortDescription}
        >
          <CtaLink href={`/hotels/${property.slug}/reserve?room=${encodeURIComponent(room.slug)}`}>
            Inquire About This Room
          </CtaLink>
        </PageShell>

        <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-16 md:grid-cols-4 md:px-10">
          <div className="border border-border-subtle p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-accent-readable">Category</p>
            <p className="mt-2 text-text-primary">{room.category}</p>
          </div>
          <div className="border border-border-subtle p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-accent-readable">Guests</p>
            <p className="mt-2 text-text-primary">
              {room.maxAdults} adults · {room.maxChildren} children
            </p>
          </div>
          <div className="border border-border-subtle p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-accent-readable">Size</p>
            <p className="mt-2 text-text-primary">
              {room.squareFeet ? `${room.squareFeet} sq ft` : 'Upon inquiry'}
            </p>
          </div>
          <div className="border border-border-subtle p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-accent-readable">Views</p>
            <p className="mt-2 text-text-primary">
              {room.viewTypes.join(', ') || 'Curated by property'}
            </p>
          </div>
        </section>

        {room.displayRate?.showRate ? (
          <section className="mx-auto max-w-6xl px-6 pb-8 md:px-10">
            <div className="border border-border-accent bg-surface-elevated p-6">
              <p className="text-sm text-text-secondary">
                {room.displayRate.qualifier}:{' '}
                <span className="font-semibold text-text-primary">
                  {room.displayRate.currency} {room.displayRate.amount.toLocaleString()}
                </span>
              </p>
              <p className="mt-2 text-xs leading-6 text-text-secondary">
                {room.displayRate.disclaimer}
              </p>
            </div>
          </section>
        ) : null}

        <EditorialSection
          eyebrow="Accommodation"
          title="Designed for privacy, proportion, and a slower sense of arrival."
          body="The room detail route is intentionally informational in Phase 1. Guests submit inquiries rather than triggering a live booking engine."
        />

        <ReserveCta propertySlug={property.slug} roomSlug={room.slug} />
      </main>
    );
  } catch {
    notFound();
  }
}
