export interface CaptionedImageAsset {
  id: string;
  url: string;
  altText: string;
  caption?: string;
  category?: string;
  lqip?: string;
}

export interface StorySummary {
  id: string;
  slug: string;
  title: string;
  category: 'destinations' | 'culture' | 'culinary' | 'wellness' | 'behindTheBrand';
  excerpt: string;
  publishedAt: string;
  readTimeMinutes: number;
  heroImage: CaptionedImageAsset;
  relatedPropertySlugs: string[];
}

export interface GalleryCollectionSummary {
  id: string;
  propertySlug: string;
  title: string;
  category: 'general' | 'rooms' | 'dining' | 'outdoor' | 'spa' | 'events';
  images: CaptionedImageAsset[];
}

export interface DiningVenueSummary {
  id: string;
  propertySlug: string;
  slug: string;
  name: string;
  cuisineType: string;
  mealPeriods: string[];
  shortDescription: string;
  heroImage: CaptionedImageAsset;
}

export interface ExperienceSummary {
  id: string;
  propertySlug: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  duration?: string;
  seasonality?: string;
  heroImage: CaptionedImageAsset;
}
