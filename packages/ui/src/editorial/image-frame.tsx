import type { ReactNode } from 'react';

export interface ImageFrameProps {
  children: ReactNode;
  caption?: string;
}

export function ImageFrame({ children, caption }: ImageFrameProps) {
  return (
    <figure className="space-y-3">
      <div className="overflow-hidden border border-border-subtle bg-surface-subtle">
        {children}
      </div>
      {caption ? (
        <figcaption className="text-sm leading-6 text-text-secondary">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
