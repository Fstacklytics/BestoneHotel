import { defineField, defineType } from 'sanity';

export const propertyLocation = defineType({
  name: 'propertyLocation',
  title: 'Property Location',
  type: 'object',
  fields: [
    defineField({
      name: 'addressLine1',
      title: 'Address Line 1',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'addressLine2', title: 'Address Line 2', type: 'string' }),
    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'region', title: 'Region / State', type: 'string' }),
    defineField({
      name: 'countryCode',
      title: 'Country Code',
      type: 'string',
      validation: (rule) => rule.required().length(2),
    }),
    defineField({ name: 'postalCode', title: 'Postal Code', type: 'string' }),
    defineField({ name: 'coordinates', title: 'Coordinates', type: 'geopoint' }),
    defineField({
      name: 'timezone',
      title: 'IANA Timezone',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
});
