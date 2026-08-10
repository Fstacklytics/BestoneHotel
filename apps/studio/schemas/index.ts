import { amenityCategory } from './objects/amenity-category';
import { captionedImage } from './objects/captioned-image';
import { ctaBlock } from './objects/cta-block';
import { displayRate } from './objects/display-rate';
import { heroMedia } from './objects/hero-media';
import { propertyLocation } from './objects/location';
import { navigationItem } from './objects/navigation-item';
import { seoFields } from './objects/seo-fields';
import { storyBlock } from './objects/story-block';
import { visualIdentity } from './objects/visual-identity';
import { diningVenue } from './documents/dining-venue';
import { eventSpace } from './documents/event-space';
import { experience } from './documents/experience';
import { galleryCollection } from './documents/gallery-collection';
import { legalPage } from './documents/legal-page';
import { property } from './documents/property';
import { roomSuite } from './documents/room-suite';
import { story } from './documents/story';
import { wellnessOffering } from './documents/wellness-offering';
import { brandSettings } from './singletons/brand-settings';

export const schemaTypes = [
  amenityCategory,
  captionedImage,
  ctaBlock,
  displayRate,
  heroMedia,
  propertyLocation,
  navigationItem,
  seoFields,
  storyBlock,
  visualIdentity,
  brandSettings,
  property,
  roomSuite,
  diningVenue,
  experience,
  wellnessOffering,
  eventSpace,
  galleryCollection,
  story,
  legalPage,
];
