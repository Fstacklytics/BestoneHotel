import { defineField, defineType } from 'sanity';

const hexColorPattern = /^#([0-9A-Fa-f]{6})$/;

export const visualIdentity = defineType({
  name: 'visualIdentity',
  title: 'Visual Identity',
  type: 'object',
  fields: [
    defineField({
      name: 'primaryColor',
      title: 'Primary Color',
      type: 'string',
      validation: (rule) => rule.required().regex(hexColorPattern, { name: 'hex color' }),
    }),
    defineField({
      name: 'secondaryColor',
      title: 'Secondary Color',
      type: 'string',
      validation: (rule) => rule.required().regex(hexColorPattern, { name: 'hex color' }),
    }),
    defineField({
      name: 'accentColor',
      title: 'Accent Color',
      type: 'string',
      validation: (rule) => rule.required().regex(hexColorPattern, { name: 'hex color' }),
    }),
    defineField({
      name: 'headingFont',
      title: 'Heading Font',
      type: 'string',
      initialValue: 'Cormorant Garamond',
      options: {
        list: ['Cormorant Garamond', 'Playfair Display', 'Libre Baskerville', 'EB Garamond'],
      },
    }),
    defineField({
      name: 'bodyFont',
      title: 'Body Font',
      type: 'string',
      initialValue: 'Source Serif 4',
      options: { list: ['Source Serif 4', 'Literata', 'Inter', 'System Serif'] },
    }),
    defineField({
      name: 'accentFont',
      title: 'Accent Font',
      type: 'string',
      initialValue: 'Inter',
      options: { list: ['Inter', 'Jost', 'System Sans'] },
    }),
    defineField({
      name: 'logoLight',
      title: 'Logo for Light Backgrounds',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'logoDark',
      title: 'Logo for Dark Backgrounds',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'logoMonogram',
      title: 'Monogram',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
});
