import { defineField, defineType } from 'sanity';

export const brandSettings = defineType({
  name: 'brandSettings',
  title: 'Brand Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'brandName',
      title: 'Brand Name',
      type: 'string',
      initialValue: 'Bestone Hotel',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'defaultThemeMode',
      title: 'Default Theme Mode',
      type: 'string',
      initialValue: 'light',
      options: { list: ['light', 'dark', 'editorialDark'] },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'navigation',
      title: 'Global Navigation',
      type: 'array',
      of: [{ type: 'navigationItem' }],
    }),
    defineField({
      name: 'featuredProperties',
      title: 'Featured Properties',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'property' }] }],
    }),
    defineField({
      name: 'featuredStory',
      title: 'Featured Story',
      type: 'reference',
      to: [{ type: 'story' }],
    }),
    defineField({
      name: 'footerNavigation',
      title: 'Footer Navigation',
      type: 'array',
      of: [{ type: 'navigationItem' }],
    }),
    defineField({
      name: 'defaultReserveCtaLabel',
      title: 'Default Reserve CTA Label',
      type: 'string',
      initialValue: 'Reserve a Stay',
    }),
    defineField({
      name: 'ibeGlobalMode',
      title: 'Future IBE Global Mode',
      type: 'string',
      initialValue: 'disabled',
      options: { list: ['disabled', 'enabled'] },
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            value === 'disabled' ? true : 'Phase 1 requires global IBE mode to remain disabled.',
          ),
    }),
    defineField({ name: 'defaultSeo', title: 'Default SEO', type: 'seoFields' }),
  ],
  preview: {
    prepare() {
      return { title: 'Brand Settings' };
    },
  },
});
