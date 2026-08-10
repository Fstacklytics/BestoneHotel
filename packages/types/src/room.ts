import type { SeoFields } from './brand';

export type RoomCategory = 'room' | 'suite' | 'villa' | 'residence' | 'penthouse';

export interface DisplayRate {
  amount: number;
  currency: string;
  qualifier: string;
  disclaimer: string;
  showRate: boolean;
}

export interface RoomSuiteSummary {
  id: string;
  sanityId: string;
  propertySanityId: string;
  slug: string;
  name: string;
  category: RoomCategory;
  shortDescription: string;
  squareFeet?: number;
  squareMeters?: number;
  maxAdults: number;
  maxChildren: number;
  bedConfiguration?: string;
  viewTypes: string[];
  displayRate?: DisplayRate;
  ibeRoomTypeCode: string | null;
  ibeRatePlanCode: string | null;
  ibePackageCodes: string[] | null;
  seo: SeoFields;
}
