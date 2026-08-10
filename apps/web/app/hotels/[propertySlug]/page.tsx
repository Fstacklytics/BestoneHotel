import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EditorialSection } from '@bestone/ui';
import { CtaLink } from '@/components/cta/cta-link';
import { ReserveCta } from '@/components/cta/reserve-cta';
import { PropertyStatusBadge } from '@/components/property/property-status-badge';
import { RoomCard } from '@/components/room/room-card';
import {
  getDiningVenuesByPropertySlug,
  getExperiencesByPropertySlug,
  getFeaturedRoomsByPropertySlug,
  getPropertyBySlug,
} from '@/lib/services';

export const revalidate = 60;

export default async function PropertyPage({
  params,
}: Readonly<{ params: { propertySlug: string } }>) {
  try {
    const [property, rooms, diningVenues, experiences] = await Promise.all([
      getPropertyBySlug(params.propertySlug),
      getFeaturedRoomsByPropertySlug(params.propertySlug),
      getDiningVenuesByPropertySlug(params.propertySlug),
      getExperiencesByPropertySlug(params.propertySlug),
    ]);

    const location = [
      property.location.city,
      property.location.region,
      property.location.countryCode,
    ]
      .filter(Boolean)
      .join(', ');

    return (
      <main>
        <section className="relative flex min-h-[calc(100vh-5rem)] items-end overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(205,127,50,0.28),transparent_32%),linear-gradient(135deg,rgb(var(--color-surface-subtle)),rgb(var(--color-surface)))]" />
          <div className="relative mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28">
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-readable">
                {location}
              </p>
              <PropertyStatusBadge status={property.status} />
            </div>
            <h1 className="max-w-5xl font-display text-6xl leading-[0.92] tracking-[-0.04em] text-text-primary md:text-8xl">
              {property.displayName}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-text-secondary">
              {property.tagline}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <CtaLink href={`/hotels/${property.slug}/reserve`}>
                Reserve at {property.displayName}
              </CtaLink>
              <CtaLink href={`/hotels/${property.slug}/rooms-and-suites`} tone="secondary">
                Rooms & Suites
              </CtaLink>
            </div>
          </div>
        </section>

        <EditorialSection
          eyebrow="The Property"
          title="A place-specific expression within the Bestone collection."
          body="This microsite uses server-rendered property context and theme variables. Phase 1 remains a manual inquiry experience with no live booking engine."
        />

        <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">
                Rooms & Suites
              </p>
              <h2 className="mt-3 font-display text-4xl tracking-[-0.025em]">
                Featured accommodations
              </h2>
            </div>
            <Link
              href={`/hotels/${property.slug}/rooms-and-suites`}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-readable"
            >
              View all
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} propertySlug={property.slug} />
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-20 md:grid-cols-2 md:px-10">
          <div className="border border-border-subtle bg-surface-elevated p-8">
            <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Dining</p>
            <h2 className="mt-4 font-display text-4xl tracking-[-0.025em]">
              {diningVenues[0]?.name ?? 'Dining by Bestone'}
            </h2>
            <p className="mt-4 text-base leading-7 text-text-secondary">
              {diningVenues[0]?.shortDescription ?? 'Dining content will be curated by property.'}
            </p>
            <Link
              href={`/hotels/${property.slug}/dining`}
              className="mt-6 inline-flex text-xs font-semibold uppercase tracking-[0.18em] text-accent-readable"
            >
              Explore dining
            </Link>
          </div>
          <div className="border border-border-subtle bg-surface-elevated p-8">
            <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Experiences</p>
            <h2 className="mt-4 font-display text-4xl tracking-[-0.025em]">
              {experiences[0]?.name ?? 'Signature experiences'}
            </h2>
            <p className="mt-4 text-base leading-7 text-text-secondary">
              {experiences[0]?.shortDescription ??
                'Experiences content will be curated by property.'}
            </p>
            <Link
              href={`/hotels/${property.slug}/experiences`}
              className="mt-6 inline-flex text-xs font-semibold uppercase tracking-[0.18em] text-accent-readable"
            >
              Explore experiences
            </Link>
          </div>
        </section>

        <ReserveCta propertySlug={property.slug} />
      </main>
    );
  } catch {
    notFound();
  }
}
