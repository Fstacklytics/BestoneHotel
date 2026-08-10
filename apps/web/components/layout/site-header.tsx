import Link from 'next/link';
import { MobileMenu } from '@/components/navigation/mobile-menu';

const primaryLinks = [
  { href: '/collection', label: 'Collection' },
  { href: '/hotels', label: 'Hotels' },
  { href: '/stories', label: 'Stories' },
  { href: '/about', label: 'About' },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link href="/" className="font-display text-2xl tracking-[-0.03em] text-text-primary">
          Bestone
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-underline text-xs font-semibold uppercase tracking-[0.18em] text-text-secondary transition-colors duration-300 ease-luxury-shift hover:text-accent-readable"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Link
            href="/reserve"
            className="inline-flex min-h-10 items-center justify-center border border-border-subtle px-4 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-text-primary transition-colors duration-300 ease-luxury-shift hover:border-accent-readable"
          >
            Reserve
          </Link>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
