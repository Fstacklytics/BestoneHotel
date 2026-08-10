import { PageShell } from '@bestone/ui';
import { StoryCard } from '@/components/story/story-card';
import { getStories } from '@/lib/services';

export const revalidate = 300;

export default async function StoriesPage() {
  const stories = await getStories();

  return (
    <main>
      <PageShell
        eyebrow="Stories"
        title="Editorial journeys from the Bestone collection."
        description="A considered archive of destinations, rituals, culture, and the quiet craft of hospitality."
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-2 md:px-10">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </section>
    </main>
  );
}
