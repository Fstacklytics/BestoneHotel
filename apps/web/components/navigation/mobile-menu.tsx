'use client';

import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '/collection', label: 'Collection' },
  { href: '/hotels', label: 'Hotels' },
  { href: '/stories', label: 'Stories' },
  { href: '/about', label: 'About' },
  { href: '/reserve', label: 'Reserve' },
] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-xs font-semibold uppercase tracking-[0.18em] text-text-secondary"
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        Menu
      </button>
      {open ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-surface px-6 py-6 text-text-primary motion-safe:animate-[luxury-menu-in_420ms_var(--ease-luxury-enter)_both]"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="font-display text-3xl tracking-[-0.03em]"
            >
              Bestone
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-readable"
            >
              Close
            </button>
          </div>
          <nav className="mt-16 grid gap-6" aria-label="Mobile navigation">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-5xl leading-none tracking-[-0.04em] text-text-primary motion-safe:animate-[luxury-link-in_520ms_var(--ease-luxury-enter)_both]"
                style={{ animationDelay: `${index * 55}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
