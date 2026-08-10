import { defineField, defineType } from 'sanity';

export const property = defineType({
  name: 'property',
  title: 'Property',
  type: 'document',
  groups: [
    { name: 'identity', title: 'Identity', default: true },
    { name: 'location', title: 'Location' },
    { name: 'content', title: 'Content' },
    { name: 'offerings', title: 'Offerings' },
    { name: 'configuration', title: 'Configuration' },
    { name: 'seo', title: 'SEO' }
  ],
  fields: [
    defineField({ name: 'displayName', title: 'Display Name', type: 'string', group: 'identity', validation: (rule) => rule.required().max(120) }),
    defineField({ name: 'legalName', title: 'Legal Name', type: 'string', group: 'identity', validation: (rule) => rule.required().max(180) }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', group: 'identity', options: { source: 'displayName' }, validation: (rule) => rule.required() }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      group: 'identity',
      initialValue: 'active',
      options: { list: ['active', 'comingSoon', 'seasonalClosure', 'archived'] },
      validation: (rule) => rule.required()
    }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string', group: 'identity', validation: (rule) => rule.required().max(100) }),
    defineField({ name: 'shortDescription', title: 'Short Description', type: 'text', rows: 3, group: 'identity', validation: (rule) => rule.required().max(300) }),
    defineField({ name: 'visualIdentity', title: 'Visual Identity', type: 'visualIdentity', group: 'identity', validation: (rule) => rule.required() }),
    defineField({ name: 'location', title: 'Location', type: 'propertyLocation', group: 'location', validation: (rule) => rule.required() }),
    defineField({ name: 'currency', title: 'Currency', type: 'string', initialValue: 'USD', group: 'location', validation: (rule) => rule.required().length(3) }),
    defineField({ name: 'locale', title: 'Locale', type: 'string', initialValue: 'en-US', group: 'location', validation: (rule) => rule.required() }),
    defineField({ name: 'hero', title: 'Hero', type: 'heroMedia', group: 'content', validation: (rule) => rule.required() }),
    defineField({ name: 'brandNarrative', title: 'Brand Narrative', type: 'array', of: [{ type: 'block' }], group: 'content', validation: (rule) => rule.required() }),
    defineField({ name: 'storyBlocks', title: 'Story Blocks', type: 'array', of: [{ type: 'storyBlock' }], group: 'content', validation: (rule) => rule.min(1) }),
    defineField({ name: 'amenityCategories', title: 'Amenity Categories', type: 'array', of: [{ type: 'amenityCategory' }], group: 'offerings' }),
    defineField({ name: 'featuredRooms', title: 'Featured Rooms', type: 'array', of: [{ type: 'reference', to: [{ type: 'roomSuite' }] }], group: 'offerings' }),
    defineField({ name: 'featuredDiningVenues', title: 'Featured Dining Venues', type: 'array', of: [{ type: 'reference', to: [{ type: 'diningVenue' }] }], group: 'offerings' }),
    defineField({ name: 'featuredExperiences', title: 'Featured Experiences', type: 'array', of: [{ type: 'reference', to: [{ type: 'experience' }] }], group: 'offerings' }),
    defineField({ name: 'galleryCollections', title: 'Gallery Collections', type: 'array', of: [{ type: 'reference', to: [{ type: 'galleryCollection' }] }], group: 'offerings' }),
    defineField({ name: 'dbPropertyId', title: 'Operational Database Property ID', type: 'string', group: 'configuration', description: 'UUID from PostgreSQL properties table.' }),
    defineField({ name: 'ibePropertyCode', title: 'Future IBE Property Code', type: 'string', group: 'configuration', description: 'Phase 2 placeholder. Leave blank in Phase 1.' }),
    defineField({ name: 'pmsPropertyId', title: 'Future PMS Property ID', type: 'string', group: 'configuration', description: 'Phase 2 placeholder. Leave blank in Phase 1.' }),
    defineField({
      name: 'bookingMode',
      title: 'Booking Mode',
      type: 'string',
      group: 'configuration',
      initialValue: 'manualInquiry',
      options: { list: ['manualInquiry', 'ibeEnabled'] },
      validation: (rule) =>
        rule.required().custom((value) => (value === 'manualInquiry' ? true : 'Phase 1 requires booking mode to remain manualInquiry.'))
    }),
    defineField({ name: 'inquiryNotificationEmail', title: 'Inquiry Notification Email', type: 'string', group: 'configuration', validation: (rule) => rule.email() }),
    defineField({ name: 'seo', title: 'SEO', type: 'seoFields', group: 'seo' })
  ],
  preview: {
    select: { title: 'displayName', subtitle: 'status', media: 'hero.image' }
  }
});
