import type { SeoFields } from './brand';

export type PropertyStatus = 'active' | 'comingSoon' | 'seasonalClosure' | 'archived';
export type BookingMode = 'manualInquiry' | 'ibeEnabled';

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface PropertyLocation {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  region?: string;
  countryCode: string;
  postalCode?: string;
  coordinates?: GeoCoordinates;
  timezone: string;
}

export interface VisualIdentity {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  headingFont: string;
  bodyFont: string;
  accentFont: string;
  logoLightUrl?: string;
  logoDarkUrl?: string;
  logoMonogramUrl?: string;
}

export interface PropertySummary {
  id: string;
  sanityId: string;
  slug: string;
  displayName: string;
  status: PropertyStatus;
  tagline: string;
  location: PropertyLocation;
  visualIdentity: VisualIdentity;
  bookingMode: BookingMode;
  ibePropertyCode: string | null;
  pmsPropertyId: string | null;
  seo: SeoFields;
}
