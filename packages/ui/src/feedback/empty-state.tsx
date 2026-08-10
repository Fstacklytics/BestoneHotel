import type { ReactNode } from 'react';

export interface EmptyStateProps {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ eyebrow, title, description, action }: EmptyStateProps) {
  return (
    <section className="border border-border-subtle bg-surface-elevated p-8 text-center">
      {eyebrow ? (
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-accent-readable">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-3xl leading-tight text-text-primary">{title}</h2>
      <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-text-secondary">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </section>
  );
}
