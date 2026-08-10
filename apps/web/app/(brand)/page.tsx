import { EditorialSection } from '@bestone/ui';
import { CtaLink } from '@/components/cta/cta-link';
import { PropertyCard } from '@/components/property/property-card';
import { StoryCard } from '@/components/story/story-card';
import { ReserveCta } from '@/components/cta/reserve-cta';
import { getAllProperties, getFeaturedStory } from '@/lib/services';

export const revalidate = 60;

export default async function HomePage() {
  const [properties, featuredStory] = await Promise.all([getAllProperties(), getFeaturedStory()]);

  return (
    <main>
      <section className="relative flex min-h-[calc(100vh-5rem)] items-end overflow-hidden bg-surface">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(205,127,50,0.24),transparent_30%),linear-gradient(135deg,rgb(var(--color-surface)),rgb(var(--color-surface-subtle)))]" />
        <div className="relative mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-accent-readable">
            Bestone Hotel
          </p>
          <h1 className="max-w-5xl font-display text-6xl leading-[0.92] tracking-[-0.04em] text-text-primary md:text-8xl">
            A quieter expression of luxury hospitality.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-text-secondary">
            A premium collection of deeply personal hotels, shaped by place, ritual, and the kind of
            service that does not announce itself.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <CtaLink href="/collection">Explore the Collection</CtaLink>
            <CtaLink href="/reserve" tone="secondary">
              Reserve a Stay
            </CtaLink>
          </div>
        </div>
      </section>

      <EditorialSection
        eyebrow="Collection"
        title="Properties with their own sense of weather, texture, and time."
        body="Each Bestone address is treated as a microsite within the larger collection, with its own visual identity and editorial rhythm."
      />

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-20 md:grid-cols-3 md:px-10">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </section>

      <EditorialSection
        eyebrow="Philosophy"
        title="Hospitality composed as atmosphere."
        body="Bestone is built around manual, attentive inquiry rather than transactional booking patterns. In Phase 1, every reservation conversation is intentionally handled by the team."
      />

      <section className="mx-auto max-w-4xl px-6 pb-16 md:px-10">
        <StoryCard story={featuredStory} />
      </section>

      <ReserveCta />
    </main>
  );
}
