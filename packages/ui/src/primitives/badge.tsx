import type { HTMLAttributes, ReactNode } from 'react';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'error';

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'border-border-subtle text-text-secondary',
  accent: 'border-accent-readable bg-accent-soft/40 text-accent-readable',
  success: 'border-success text-success',
  warning: 'border-warning text-warning',
  error: 'border-error text-error',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  children: ReactNode;
}

export function Badge({ tone = 'neutral', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center border px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${toneClasses[tone]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
