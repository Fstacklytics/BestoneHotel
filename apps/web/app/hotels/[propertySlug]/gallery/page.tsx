import { notFound } from 'next/navigation';
import { EmptyState, PageShell } from '@bestone/ui';
import { GalleryLightbox } from '@/components/gallery/gallery-lightbox';
import { getGalleryCollectionsByPropertySlug, getPropertyBySlug } from '@/lib/services';

export const revalidate = 300;

export default async function GalleryPage({
  params,
}: Readonly<{ params: { propertySlug: string } }>) {
  try {
    const [property, collections] = await Promise.all([
      getPropertyBySlug(params.propertySlug),
      getGalleryCollectionsByPropertySlug(params.propertySlug),
    ]);
    const images = collections.flatMap((collection) => collection.images);

    return (
      <main>
        <PageShell
          eyebrow={property.displayName}
          title="Gallery."
          description="A visual index of property atmosphere, rooms, dining, and setting."
        />
        <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
          {images.length > 0 ? (
            <GalleryLightbox images={images} />
          ) : (
            <EmptyState
              title="Gallery is being curated"
              description="Photography will appear here once the property media edit is approved."
            />
          )}
        </section>
      </main>
    );
  } catch {
    notFound();
  }
}
