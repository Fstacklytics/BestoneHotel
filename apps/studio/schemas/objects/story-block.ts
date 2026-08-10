import type { PreviewValue } from 'sanity';
import { defineField, defineType } from 'sanity';

export const storyBlock = defineType({
  name: 'storyBlock',
  title: 'Editorial Story Block',
  type: 'object',
  fields: [
    defineField({
      name: 'kind',
      title: 'Layout Type',
      type: 'string',
      initialValue: 'splitTextImage',
      options: {
        list: [
          { title: 'Rich Text', value: 'richText' },
          { title: 'Full-Bleed Image', value: 'fullBleedImage' },
          { title: 'Split Text / Image', value: 'splitTextImage' },
          { title: 'Pull Quote', value: 'pullQuote' },
          { title: 'Image Gallery', value: 'imageGallery' },
          { title: 'CTA', value: 'cta' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      validation: (rule) => rule.max(80),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (rule) => rule.max(160),
    }),
    defineField({ name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'image', title: 'Image', type: 'captionedImage' }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'captionedImage' }],
    }),
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(500),
    }),
    defineField({
      name: 'quoteAttribution',
      title: 'Quote Attribution',
      type: 'string',
      validation: (rule) => rule.max(120),
    }),
    defineField({ name: 'cta', title: 'CTA', type: 'ctaBlock' }),
  ],
  preview: {
    select: { title: 'heading', subtitle: 'kind', media: 'image.image' },
    prepare(selection: { title?: unknown; subtitle?: unknown; media?: unknown }) {
      return {
        title: (typeof selection.title === 'string' ? selection.title : null) || 'Editorial block',
        subtitle: typeof selection.subtitle === 'string' ? selection.subtitle : '',
        media: selection.media as PreviewValue['media'],
      };
    },
  },
});
