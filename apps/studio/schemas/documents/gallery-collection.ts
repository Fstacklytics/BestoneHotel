import { defineField, defineType } from 'sanity';

export const galleryCollection = defineType({
  name: 'galleryCollection',
  title: 'Gallery Collection',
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
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      initialValue: 'general',
      options: { list: ['general', 'rooms', 'dining', 'outdoor', 'spa', 'events'] },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'captionedImage' }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number', initialValue: 100 }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', media: 'images.0.image' },
  },
});
