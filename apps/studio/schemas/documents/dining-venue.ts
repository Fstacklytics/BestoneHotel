import { defineField, defineType } from 'sanity';

export const diningVenue = defineType({
  name: 'diningVenue',
  title: 'Dining Venue',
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
      name: 'cuisineType',
      title: 'Cuisine Type',
      type: 'string',
      validation: (rule) => rule.max(120),
    }),
    defineField({
      name: 'mealPeriods',
      title: 'Meal Periods',
      type: 'array',
      of: [{ type: 'string' }],
      options: { list: ['breakfast', 'lunch', 'dinner', 'bar', 'afternoonTea', 'privateDining'] },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (rule) => rule.required(),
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
    defineField({ name: 'hours', title: 'Static Hours', type: 'array', of: [{ type: 'string' }] }),
    defineField({
      name: 'reservationNote',
      title: 'Reservation Note',
      type: 'text',
      rows: 2,
      description: 'Manual contact note only. No live dining reservation integration in Phase 1.',
    }),
    defineField({
      name: 'menuAsset',
      title: 'Static Menu Asset',
      type: 'file',
      description: 'Static PDF or image only. No live menu integration.',
    }),
    defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number', initialValue: 100 }),
    defineField({
      name: 'futureDiningBookingCode',
      title: 'Future Dining Booking Code',
      type: 'string',
      description: 'Future integration placeholder. Leave blank in Phase 1.',
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seoFields' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'cuisineType', media: 'heroImage.image' },
  },
});
