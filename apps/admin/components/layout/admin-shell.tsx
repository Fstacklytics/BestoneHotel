import Link from 'next/link';
import type { ReactNode } from 'react';
import type { AdminProfile } from '@bestone/types';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/inquiries', label: 'Inquiries' },
  { href: '/exports', label: 'Exports' },
  { href: '/users', label: 'Users' },
  { href: '/audit', label: 'Audit' },
  { href: '/settings', label: 'Settings' },
] as const;

export function AdminShell({ profile, children }: { profile: AdminProfile; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface text-text-primary">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-border-subtle bg-surface-subtle p-6 lg:block">
        <Link href="/dashboard" className="font-display text-3xl tracking-[-0.03em]">
          Bestone Admin
        </Link>
        <p className="mt-3 text-sm leading-6 text-text-secondary">
          Secure inquiry operations. Manual reservations workflow only.
        </p>
        <nav aria-label="Admin navigation" className="mt-10 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block border border-transparent px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-secondary transition-colors duration-300 ease-luxury-shift hover:border-border-subtle hover:text-accent-readable"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface/90 backdrop-blur-xl">
          <div className="flex min-h-20 items-center justify-between gap-6 px-6 md:px-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent-readable">
                {profile.role.replaceAll('_', ' ')}
              </p>
              <p className="mt-1 text-sm text-text-secondary">Signed in as {profile.displayName}</p>
            </div>
            <Link
              href="/login"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-text-secondary hover:text-accent-readable"
            >
              Sign out preview
            </Link>
          </div>
        </header>
        <main className="px-6 py-10 md:px-10">{children}</main>
      </div>
    </div>
  );
}
