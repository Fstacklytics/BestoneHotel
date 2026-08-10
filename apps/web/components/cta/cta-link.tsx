import Link from 'next/link';
import type { ReactNode } from 'react';

export type CtaLinkTone = 'primary' | 'secondary' | 'ghost';

const toneClasses: Record<CtaLinkTone, string> = {
  primary: 'border-accent-readable bg-accent-readable text-white hover:bg-accent',
  secondary: 'border-border-subtle bg-transparent text-text-primary hover:border-accent-readable',
  ghost: 'border-transparent bg-transparent text-text-secondary hover:text-accent-readable',
};

export function CtaLink({
  href,
  tone = 'primary',
  children,
  className = '',
}: {
  href: string;
  tone?: CtaLinkTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center border px-5 text-sm font-medium uppercase tracking-[0.12em] transition-colors duration-300 ease-luxury-shift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-readable ${toneClasses[tone]} ${className}`}
    >
      {children}
    </Link>
  );
}
