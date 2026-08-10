import Link from 'next/link';
import { Card } from '@bestone/ui';
import type { StorySummary } from '@bestone/types';

export function StoryCard({ story }: { story: StorySummary }) {
  return (
    <Card className="space-y-5">
      <p className="text-xs uppercase tracking-[0.2em] text-accent-readable">{story.category}</p>
      <h2 className="font-display text-3xl leading-tight tracking-[-0.025em] text-text-primary">
        {story.title}
      </h2>
      <p className="text-base leading-7 text-text-secondary">{story.excerpt}</p>
      <p className="text-xs uppercase tracking-[0.16em] text-text-secondary">
        {story.readTimeMinutes} min read
      </p>
      <Link
        href={`/stories/${story.slug}`}
        className="inline-flex text-xs font-semibold uppercase tracking-[0.18em] text-accent-readable"
      >
        Read story
      </Link>
    </Card>
  );
}
