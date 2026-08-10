import { defineField, defineType } from 'sanity';

export const captionedImage = defineType({
  name: 'captionedImage',
  title: 'Captioned Image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'altText',
      title: 'Alt Text',
      type: 'string',
      description:
        'Required for meaningful images. Decorative images should be clearly marked in presentation logic.',
      validation: (rule) => rule.required().max(180),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      validation: (rule) => rule.max(220),
    }),
    defineField({
      name: 'credit',
      title: 'Credit',
      type: 'string',
      validation: (rule) => rule.max(120),
    }),
    defineField({
      name: 'cloudinaryPublicId',
      title: 'Cloudinary Public ID',
      type: 'string',
      description: 'Optional external media reference used by the Cloudinary delivery pipeline.',
    }),
    defineField({
      name: 'lqip',
      title: 'Low Quality Image Placeholder',
      type: 'string',
      description:
        'Optional generated blur placeholder, populated by media tooling when available.',
    }),
  ],
  preview: {
    select: { title: 'altText', subtitle: 'caption', media: 'image' },
  },
});
