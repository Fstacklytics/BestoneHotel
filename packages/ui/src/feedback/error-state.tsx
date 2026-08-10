import type { ReactNode } from 'react';

export interface ErrorStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function ErrorState({ title, description, action }: ErrorStateProps) {
  return (
    <section className="border border-error/40 bg-surface-elevated p-8">
      <p className="mb-3 text-xs uppercase tracking-[0.2em] text-error">Assistance required</p>
      <h2 className="font-display text-3xl leading-tight text-text-primary">{title}</h2>
      <p className="mt-4 max-w-xl text-base leading-7 text-text-secondary">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </section>
  );
}
