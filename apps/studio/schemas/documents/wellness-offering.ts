import { defineField, defineType } from 'sanity';

export const wellnessOffering = defineType({
  name: 'wellnessOffering',
  title: 'Wellness Offering',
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
      name: 'type',
      title: 'Type',
      type: 'string',
      options: { list: ['treatment', 'ritual', 'facility', 'program'] },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'duration', title: 'Duration', type: 'string' }),
    defineField({
      name: 'priceIndicator',
      title: 'Price Indicator',
      type: 'string',
      description: 'Static display only. No live spa booking.',
    }),
    defineField({ name: 'heroImage', title: 'Hero Image', type: 'captionedImage' }),
    defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number', initialValue: 100 }),
    defineField({
      name: 'futureSpaBookingCode',
      title: 'Future Spa Booking Code',
      type: 'string',
      description: 'Future integration placeholder. Leave blank in Phase 1.',
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'type', media: 'heroImage.image' },
  },
});
