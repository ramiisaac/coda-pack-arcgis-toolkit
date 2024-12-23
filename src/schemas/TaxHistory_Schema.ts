import * as coda from '@codahq/packs-sdk';

export const TaxHistory_Schema = coda.makeObjectSchema({
  properties: {
    name: { type: coda.ValueType.String },
    description: { type: coda.ValueType.String },
    yearCount: { type: coda.ValueType.Number },
    totalTax: { type: coda.ValueType.Number },
    latestYear: { type: coda.ValueType.Number },
    url: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.Url,
    },
  },
  displayProperty: 'name',
  idProperty: 'name',
  featuredProperties: ['yearCount', 'totalTax', 'latestYear'],
});

export type TaxHistoryResult = coda.SchemaType<typeof TaxHistory_Schema>;
