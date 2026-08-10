import { notFound } from 'next/navigation';
import { PageShell, EditorialSection } from '@bestone/ui';
import { getStoryBySlug } from '@/lib/services';

export const revalidate = 300;

export default async function StoryDetailPage({
  params,
}: Readonly<{ params: { storySlug: string } }>) {
  try {
    const story = await getStoryBySlug(params.storySlug);

    return (
      <main>
        <PageShell eyebrow={story.category} title={story.title} description={story.excerpt} />
        <EditorialSection
          eyebrow={`${story.readTimeMinutes} minute read`}
          title="A field note from the Bestone editorial desk."
          body="This scaffold demonstrates the article route using the service layer. Full Portable Text rendering will arrive during CMS integration."
        />
      </main>
    );
  } catch {
    notFound();
  }
}
