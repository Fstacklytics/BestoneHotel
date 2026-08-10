import type { CSSProperties, ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { getPropertyBySlug } from '@/lib/services';
import { hexToRgbTriplet } from '@/lib/theme/color';

export const revalidate = 60;

type PropertyStyle = CSSProperties & {
  '--color-accent': string;
  '--color-accent-readable': string;
  '--font-display': string;
  '--font-body': string;
  '--font-accent': string;
};

export default async function PropertyLayout({
  children,
  params,
}: Readonly<{ children: ReactNode; params: { propertySlug: string } }>) {
  try {
    const property = await getPropertyBySlug(params.propertySlug);
    const style: PropertyStyle = {
      '--color-accent': hexToRgbTriplet(property.visualIdentity.accentColor),
      '--color-accent-readable': hexToRgbTriplet(property.visualIdentity.primaryColor),
      '--font-display': property.visualIdentity.headingFont,
      '--font-body': property.visualIdentity.bodyFont,
      '--font-accent': property.visualIdentity.accentFont,
    };

    return (
      <div style={style} data-scope="property-microsite" data-property={params.propertySlug}>
        {children}
      </div>
    );
  } catch {
    notFound();
  }
}
