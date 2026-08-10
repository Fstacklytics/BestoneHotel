import type { Metadata } from 'next';
import { PublicShell } from '@/components/layout/public-shell';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Bestone Hotel',
    template: '%s | Bestone Hotel',
  },
  description: 'A premium multi-property luxury hospitality collection.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
