import Link from 'next/link';
import { Card } from '@bestone/ui';
import type { PropertySummary } from '@bestone/types';
import { PropertyStatusBadge } from './property-status-badge';

export function PropertyCard({ property }: { property: PropertySummary }) {
  const location = [property.location.city, property.location.region, property.location.countryCode]
    .filter(Boolean)
    .join(', ');

  return (
    <Card className="group overflow-hidden p-0 transition-transform duration-500 ease-luxury-shift hover:-translate-y-1">
      <div className="h-72 bg-[radial-gradient(circle_at_30%_20%,rgba(205,127,50,0.34),transparent_30%),linear-gradient(135deg,rgb(var(--color-surface-subtle)),rgb(var(--color-border-subtle)))]" />
      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-readable">{location}</p>
            <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.025em] text-text-primary">
              {property.displayName}
            </h2>
          </div>
          <PropertyStatusBadge status={property.status} />
        </div>
        <p className="text-base leading-7 text-text-secondary">{property.tagline}</p>
        <Link
          href={`/hotels/${property.slug}`}
          className="inline-flex text-xs font-semibold uppercase tracking-[0.18em] text-accent-readable"
        >
          Discover
        </Link>
      </div>
    </Card>
  );
}
