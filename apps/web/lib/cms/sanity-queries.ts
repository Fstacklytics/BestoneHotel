export const propertySummaryProjection = `{
  "id": coalesce(dbPropertyId, _id),
  "sanityId": _id,
  "slug": slug.current,
  displayName,
  status,
  tagline,
  "location": {
    "addressLine1": location.addressLine1,
    "addressLine2": location.addressLine2,
    "city": location.city,
    "region": location.region,
    "countryCode": location.countryCode,
    "postalCode": location.postalCode,
    "timezone": location.timezone,
    "coordinates": select(defined(location.coordinates) => {"latitude": location.coordinates.lat, "longitude": location.coordinates.lng}, null)
  },
  "visualIdentity": {
    "primaryColor": visualIdentity.primaryColor,
    "secondaryColor": visualIdentity.secondaryColor,
    "accentColor": visualIdentity.accentColor,
    "headingFont": visualIdentity.headingFont,
    "bodyFont": visualIdentity.bodyFont,
    "accentFont": visualIdentity.accentFont
  },
  bookingMode,
  "ibePropertyCode": coalesce(ibePropertyCode, null),
  "pmsPropertyId": coalesce(pmsPropertyId, null),
  "seo": {
    "metaTitle": coalesce(seo.metaTitle, displayName),
    "metaDescription": coalesce(seo.metaDescription, shortDescription),
    "ogImageUrl": seo.ogImage.asset->url,
    "canonicalUrl": seo.canonicalUrl,
    "noIndex": coalesce(seo.noIndex, false)
  }
}`;

export const allPropertiesQuery = `*[_type == "property" && status != "archived"] | order(displayName asc) ${propertySummaryProjection}`;
export const propertyBySlugQuery = `*[_type == "property" && slug.current == $slug][0] ${propertySummaryProjection}`;

export const roomSummaryProjection = `{
  "id": _id,
  "sanityId": _id,
  "propertySanityId": property->_id,
  "slug": slug.current,
  name,
  category,
  shortDescription,
  squareFeet,
  squareMeters,
  maxAdults,
  maxChildren,
  bedConfiguration,
  "viewTypes": coalesce(viewTypes, []),
  displayRate,
  "ibeRoomTypeCode": coalesce(ibeRoomTypeCode, null),
  "ibeRatePlanCode": coalesce(ibeRatePlanCode, null),
  "ibePackageCodes": coalesce(ibePackageCodes, null),
  "seo": {
    "metaTitle": coalesce(seo.metaTitle, name),
    "metaDescription": coalesce(seo.metaDescription, shortDescription),
    "ogImageUrl": seo.ogImage.asset->url,
    "canonicalUrl": seo.canonicalUrl,
    "noIndex": coalesce(seo.noIndex, false)
  }
}`;

export const roomsByPropertySlugQuery = `*[_type == "roomSuite" && property->slug.current == $propertySlug && isPublished == true] | order(sortOrder asc) ${roomSummaryProjection}`;
export const roomByPropertyAndSlugQuery = `*[_type == "roomSuite" && property->slug.current == $propertySlug && slug.current == $roomSlug][0] ${roomSummaryProjection}`;

export const storySummaryProjection = `{
  "id": _id,
  "slug": slug.current,
  title,
  category,
  excerpt,
  publishedAt,
  readTimeMinutes,
  "heroImage": {
    "id": heroImage.image.asset->_id,
    "url": heroImage.image.asset->url,
    "altText": heroImage.altText,
    "caption": heroImage.caption,
    "lqip": heroImage.lqip
  },
  "relatedPropertySlugs": coalesce(relatedProperties[]->slug.current, [])
}`;

export const storiesQuery = `*[_type == "story"] | order(publishedAt desc) ${storySummaryProjection}`;
export const featuredStoryQuery = `*[_type == "story"] | order(publishedAt desc)[0] ${storySummaryProjection}`;
export const storyBySlugQuery = `*[_type == "story" && slug.current == $slug][0] ${storySummaryProjection}`;

export const diningVenuesByPropertySlugQuery = `*[_type == "diningVenue" && property->slug.current == $propertySlug] | order(sortOrder asc) {
  "id": _id,
  "propertySlug": property->slug.current,
  "slug": slug.current,
  name,
  cuisineType,
  "mealPeriods": coalesce(mealPeriods, []),
  "shortDescription": coalesce(pt::text(description), ""),
  "heroImage": {
    "id": heroImage.image.asset->_id,
    "url": heroImage.image.asset->url,
    "altText": heroImage.altText,
    "caption": heroImage.caption,
    "lqip": heroImage.lqip
  }
}`;

export const experiencesByPropertySlugQuery = `*[_type == "experience" && property->slug.current == $propertySlug] | order(sortOrder asc) {
  "id": _id,
  "propertySlug": property->slug.current,
  "slug": slug.current,
  name,
  category,
  shortDescription,
  duration,
  seasonality,
  "heroImage": {
    "id": heroImage.image.asset->_id,
    "url": heroImage.image.asset->url,
    "altText": heroImage.altText,
    "caption": heroImage.caption,
    "lqip": heroImage.lqip
  }
}`;

export const galleryCollectionsByPropertySlugQuery = `*[_type == "galleryCollection" && property->slug.current == $propertySlug] | order(sortOrder asc) {
  "id": _id,
  "propertySlug": property->slug.current,
  title,
  category,
  "images": coalesce(images[]{
    "id": image.asset->_id,
    "url": image.asset->url,
    altText,
    caption,
    category,
    lqip
  }, [])
}`;
