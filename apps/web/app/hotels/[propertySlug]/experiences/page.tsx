import { notFound } from 'next/navigation';
import { EmptyState, PageShell } from '@bestone/ui';
import { getExperiencesByPropertySlug, getPropertyBySlug } from '@/lib/services';

export const revalidate = 120;

export default async function ExperiencesPage({
  params,
}: Readonly<{ params: { propertySlug: string } }>) {
  try {
    const [property, experiences] = await Promise.all([
      getPropertyBySlug(params.propertySlug),
      getExperiencesByPropertySlug(params.propertySlug),
    ]);

    return (
      <main>
        <PageShell
          eyebrow={property.displayName}
          title="Experiences."
          description="Curated property experiences are inquiry-led in Phase 1."
        />
        <section className="mx-auto max-w-6xl px-6 pb-24 md:px-10">
          {experiences.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {experiences.map((experience) => (
                <article
                  key={experience.id}
                  className="border border-border-subtle bg-surface-elevated p-8"
                >
                  <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">
                    {experience.category}
                  </p>
                  <h2 className="mt-4 font-display text-4xl tracking-[-0.025em]">
                    {experience.name}
                  </h2>
                  <p className="mt-4 text-base leading-7 text-text-secondary">
                    {experience.shortDescription}
                  </p>
                  <p className="mt-6 text-xs uppercase tracking-[0.16em] text-text-secondary">
                    {[experience.duration, experience.seasonality].filter(Boolean).join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Experiences are being curated"
              description="The property team is preparing signature experiences for this page."
            />
          )}
        </section>
      </main>
    );
  } catch {
    notFound();
  }
}
