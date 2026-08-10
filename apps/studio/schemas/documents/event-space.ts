import { defineField, defineType } from 'sanity';

export const eventSpace = defineType({
  name: 'eventSpace',
  title: 'Event Space',
  type: 'document',
  fields: [
    defineField({
      name: 'property',
      title: 'Property',
      type: 'reference',
      to: [{ type: 'property' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required().max(140),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'capacity',
      title: 'Capacity',
      type: 'object',
      fields: [
        defineField({ name: 'seated', title: 'Seated', type: 'number' }),
        defineField({ name: 'reception', title: 'Reception', type: 'number' }),
        defineField({ name: 'ceremony', title: 'Ceremony', type: 'number' }),
        defineField({ name: 'boardroom', title: 'Boardroom', type: 'number' }),
      ],
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'captionedImage',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Gallery',
      type: 'array',
      of: [{ type: 'captionedImage' }],
    }),
    defineField({ name: 'idealFor', title: 'Ideal For', type: 'array', of: [{ type: 'string' }] }),
    defineField({
      name: 'inquiryCtaLabel',
      title: 'Inquiry CTA Label',
      type: 'string',
      initialValue: 'Plan Your Event',
    }),
    defineField({
      name: 'futureEventCode',
      title: 'Future Event Code',
      type: 'string',
      description: 'Future integration placeholder. Leave blank in Phase 1.',
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seoFields' }),
  ],
  preview: {
    select: { title: 'name', media: 'heroImage.image' },
  },
});
