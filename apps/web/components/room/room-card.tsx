import Link from 'next/link';
import { Card } from '@bestone/ui';
import type { RoomSuiteSummary } from '@bestone/types';

export function RoomCard({ room, propertySlug }: { room: RoomSuiteSummary; propertySlug: string }) {
  return (
    <Card className="group overflow-hidden p-0">
      <div className="h-64 bg-[linear-gradient(135deg,rgb(var(--color-surface-subtle)),rgba(205,127,50,0.22))] transition-transform duration-700 ease-luxury-shift group-hover:scale-[1.02]" />
      <div className="space-y-4 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-accent-readable">{room.category}</p>
        <h2 className="font-display text-3xl leading-tight tracking-[-0.025em] text-text-primary">
          {room.name}
        </h2>
        <p className="text-base leading-7 text-text-secondary">{room.shortDescription}</p>
        <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.14em] text-text-secondary">
          <span>{room.maxAdults} adults</span>
          {room.squareFeet ? <span>{room.squareFeet} sq ft</span> : null}
          {room.bedConfiguration ? <span>{room.bedConfiguration}</span> : null}
        </div>
        {room.displayRate?.showRate ? (
          <p className="text-sm text-text-secondary">
            {room.displayRate.qualifier}{' '}
            <span className="font-semibold text-text-primary">
              {room.displayRate.currency} {room.displayRate.amount.toLocaleString()}
            </span>
          </p>
        ) : null}
        <Link
          href={`/hotels/${propertySlug}/rooms-and-suites/${room.slug}`}
          className="inline-flex text-xs font-semibold uppercase tracking-[0.18em] text-accent-readable"
        >
          View details
        </Link>
      </div>
    </Card>
  );
}
