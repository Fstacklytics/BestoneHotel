export type PublicationStatus = 'draft' | 'published' | 'archived';

export type BrandMode = 'light' | 'dark' | 'editorial-dark';

export interface SeoFields {
  metaTitle: string;
  metaDescription: string;
  ogImageUrl?: string;
  canonicalUrl?: string;
  noIndex: boolean;
}

export interface NavigationItem {
  label: string;
  href: string;
  external: boolean;
}

export interface BrandSettings {
  brandName: 'Bestone Hotel';
  defaultMode: BrandMode;
  navigation: NavigationItem[];
  footerNavigation: NavigationItem[];
  defaultSeo: SeoFields;
}
