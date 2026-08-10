import { defineField, defineType } from 'sanity';

export const roomSuite = defineType({
  name: 'roomSuite',
  title: 'Room / Suite',
  type: 'document',
  groups: [
    { name: 'identity', title: 'Identity', default: true },
    { name: 'specifications', title: 'Specifications' },
    { name: 'media', title: 'Media' },
    { name: 'configuration', title: 'Configuration' },
    { name: 'seo', title: 'SEO' }
  ],
  fields: [
    defineField({ name: 'property', title: 'Property', type: 'reference', to: [{ type: 'property' }], group: 'identity', validation: (rule) => rule.required() }),
    defineField({ name: 'name', title: 'Name', type: 'string', group: 'identity', validation: (rule) => rule.required().max(140) }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', group: 'identity', options: { source: 'name' }, validation: (rule) => rule.required() }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'identity',
      options: { list: ['room', 'suite', 'villa', 'residence', 'penthouse'] },
      validation: (rule) => rule.required()
    }),
    defineField({ name: 'shortDescription', title: 'Short Description', type: 'text', rows: 3, group: 'identity', validation: (rule) => rule.required().max(280) }),
    defineField({ name: 'fullDescription', title: 'Full Description', type: 'array', of: [{ type: 'block' }], group: 'identity', validation: (rule) => rule.required() }),
    defineField({ name: 'squareFeet', title: 'Square Feet', type: 'number', group: 'specifications', validation: (rule) => rule.min(1) }),
    defineField({ name: 'squareMeters', title: 'Square Meters', type: 'number', group: 'specifications', validation: (rule) => rule.min(1) }),
    defineField({ name: 'maxAdults', title: 'Max Adults', type: 'number', group: 'specifications', validation: (rule) => rule.required().integer().min(1).max(20) }),
    defineField({ name: 'maxChildren', title: 'Max Children', type: 'number', group: 'specifications', initialValue: 0, validation: (rule) => rule.required().integer().min(0).max(20) }),
    defineField({ name: 'bedConfiguration', title: 'Bed Configuration', type: 'string', group: 'specifications' }),
    defineField({ name: 'viewTypes', title: 'View Types', type: 'array', of: [{ type: 'string' }], group: 'specifications' }),
    defineField({ name: 'featuredAmenities', title: 'Featured Amenities', type: 'array', of: [{ type: 'string' }], group: 'specifications' }),
    defineField({ name: 'displayRate', title: 'Display-Only Rate', type: 'displayRate', group: 'specifications' }),
    defineField({ name: 'heroImage', title: 'Hero Image', type: 'captionedImage', group: 'media', validation: (rule) => rule.required() }),
    defineField({ name: 'gallery', title: 'Gallery', type: 'array', of: [{ type: 'captionedImage' }], group: 'media' }),
    defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number', group: 'configuration', initialValue: 100 }),
    defineField({ name: 'isFeatured', title: 'Featured on Property Landing', type: 'boolean', group: 'configuration', initialValue: false }),
    defineField({ name: 'isPublished', title: 'Published', type: 'boolean', group: 'configuration', initialValue: false }),
    defineField({ name: 'ibeRoomTypeCode', title: 'Future IBE Room Type Code', type: 'string', group: 'configuration', description: 'Phase 2 placeholder. Leave blank in Phase 1.' }),
    defineField({ name: 'ibeRatePlanCode', title: 'Future IBE Rate Plan Code', type: 'string', group: 'configuration', description: 'Phase 2 placeholder. Leave blank in Phase 1.' }),
    defineField({ name: 'ibePackageCodes', title: 'Future IBE Package Codes', type: 'array', of: [{ type: 'string' }], group: 'configuration', description: 'Phase 2 placeholder. Leave empty in Phase 1.' }),
    defineField({ name: 'seo', title: 'SEO', type: 'seoFields', group: 'seo' })
  ],
  preview: {
    select: { title: 'name', subtitle: 'category', media: 'heroImage.image' }
  }
});
