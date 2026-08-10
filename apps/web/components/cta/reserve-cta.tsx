import { CtaLink } from './cta-link';

export function ReserveCta({
  propertySlug,
  roomSlug,
}: {
  propertySlug?: string;
  roomSlug?: string;
}) {
  const href = propertySlug
    ? `/hotels/${propertySlug}/reserve${roomSlug ? `?room=${encodeURIComponent(roomSlug)}` : ''}`
    : '/reserve';

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:px-10">
      <div className="border border-border-accent bg-surface-elevated p-8 md:p-12">
        <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Manual Inquiry</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight tracking-[-0.025em] text-text-primary md:text-5xl">
          Begin a personal conversation with Bestone reservations.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary">
          Phase 1 captures secure manual inquiries only. Our team will confirm availability, rates,
          and tailored arrangements directly.
        </p>
        <div className="mt-8">
          <CtaLink href={href}>Submit Inquiry</CtaLink>
        </div>
      </div>
    </section>
  );
}
