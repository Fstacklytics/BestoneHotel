import { defineField, defineType } from 'sanity';

export const displayRate = defineType({
  name: 'displayRate',
  title: 'Display-Only Rate',
  type: 'object',
  description:
    'Static display only. This is not live pricing and must not imply confirmed availability.',
  fields: [
    defineField({
      name: 'amount',
      title: 'Amount',
      type: 'number',
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'currency',
      title: 'Currency',
      type: 'string',
      initialValue: 'USD',
      validation: (rule) => rule.length(3),
    }),
    defineField({
      name: 'qualifier',
      title: 'Qualifier',
      type: 'string',
      initialValue: 'Starting from, per night',
    }),
    defineField({
      name: 'disclaimer',
      title: 'Disclaimer',
      type: 'string',
      initialValue:
        'Rates are indicative and subject to availability. Please submit an inquiry and our reservations team will confirm current options.',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'showRate', title: 'Show Rate', type: 'boolean', initialValue: true }),
  ],
});
