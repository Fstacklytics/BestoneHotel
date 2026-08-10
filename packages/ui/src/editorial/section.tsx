import type { ReactNode } from 'react';

export interface EditorialSectionProps {
  eyebrow?: string;
  title: string;
  body?: string;
  children?: ReactNode;
}

export function EditorialSection({ eyebrow, title, body, children }: EditorialSectionProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div>
          {eyebrow ? (
            <p className="mb-4 font-accent text-eyebrow uppercase text-accent-readable">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="font-display text-editorial-section text-text-primary">{title}</h2>
        </div>
        <div>
          {body ? <p className="max-w-2xl text-lg leading-8 text-text-secondary">{body}</p> : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
