import { defineField, defineType } from 'sanity';

export const experience = defineType({
  name: 'experience',
  title: 'Experience',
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
      name: 'category',
      title: 'Category',
      type: 'string',
      options: { list: ['adventure', 'culinary', 'cultural', 'wellness', 'family', 'romantic'] },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: 'fullDescription',
      title: 'Full Description',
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
    defineField({ name: 'duration', title: 'Duration', type: 'string' }),
    defineField({ name: 'seasonality', title: 'Seasonality', type: 'string' }),
    defineField({
      name: 'priceIndicator',
      title: 'Price Indicator',
      type: 'string',
      description: 'Static display only. No live pricing.',
    }),
    defineField({
      name: 'inquiryCtaLabel',
      title: 'Inquiry CTA Label',
      type: 'string',
      initialValue: 'Inquire About This Experience',
    }),
    defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number', initialValue: 100 }),
    defineField({
      name: 'futureExperienceCode',
      title: 'Future Experience Code',
      type: 'string',
      description: 'Future integration placeholder. Leave blank in Phase 1.',
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seoFields' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'category', media: 'heroImage.image' },
  },
});
