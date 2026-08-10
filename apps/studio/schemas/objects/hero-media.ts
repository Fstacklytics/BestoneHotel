import { defineField, defineType } from 'sanity';

export const heroMedia = defineType({
  name: 'heroMedia',
  title: 'Hero Media',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Fallback / Poster Image',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'altText',
      title: 'Image Alt Text',
      type: 'string',
      validation: (rule) => rule.required().max(180),
    }),
    defineField({
      name: 'cloudinaryVideoUrl',
      title: 'Cloudinary Video URL',
      type: 'url',
      description:
        'Optional cinematic enhancement. The site must always work beautifully with the fallback image only.',
    }),
    defineField({
      name: 'overlayTone',
      title: 'Overlay Tone',
      type: 'string',
      initialValue: 'dark',
      options: { list: ['dark', 'light', 'none'] },
      validation: (rule) => rule.required(),
    }),
  ],
});
