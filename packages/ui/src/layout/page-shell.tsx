import type { ReactNode } from 'react';

export interface PageShellProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageShell({ eyebrow, title, description, children }: PageShellProps) {
  return (
    <main className="min-h-screen bg-surface text-text-primary">
      <section className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col justify-center px-6 py-24 md:px-10">
        {eyebrow ? (
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-accent-readable">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-4xl font-display text-editorial-title">
          {title}
        </h1>
        {description ? (
          <p className="mt-8 max-w-2xl text-lg leading-8 text-text-secondary">{description}</p>
        ) : null}
        {children ? <div className="mt-12">{children}</div> : null}
      </section>
    </main>
  );
}
