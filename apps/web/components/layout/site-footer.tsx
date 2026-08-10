import Link from 'next/link';

const footerGroups = [
  {
    title: 'Collection',
    links: [
      { href: '/collection', label: 'All Properties' },
      { href: '/stories', label: 'Stories' },
      { href: '/reserve', label: 'Reserve' },
    ],
  },
  {
    title: 'Bestone',
    links: [
      { href: '/about', label: 'About' },
      { href: '/press', label: 'Press' },
      { href: '/careers', label: 'Careers' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy' },
      { href: '/terms', label: 'Terms' },
      { href: '/cookies', label: 'Cookies' },
      { href: '/accessibility', label: 'Accessibility' },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle bg-surface-subtle">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_2fr] md:px-10">
        <div>
          <p className="font-display text-4xl tracking-[-0.03em] text-text-primary">Bestone</p>
          <p className="mt-5 max-w-md text-base leading-7 text-text-secondary">
            A premium collection of deeply personal hotels, shaped by place, ritual, and quiet
            service.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent-readable">
                {group.title}
              </p>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      className="text-sm text-text-secondary hover:text-accent-readable"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border-subtle px-6 py-6 text-center text-xs uppercase tracking-[0.16em] text-text-secondary md:px-10">
        © {new Date().getFullYear()} Bestone Hotel. Manual inquiries only in Phase 1.
      </div>
    </footer>
  );
}
