import * as coda from '@codahq/packs-sdk';

export const SalesHistorySchema = coda.makeObjectSchema({
  properties: {
    name: { type: coda.ValueType.String },
    description: { type: coda.ValueType.String },
    saleCount: { type: coda.ValueType.Number },
    latestPrice: { type: coda.ValueType.Number },
    latestDate: { type: coda.ValueType.String },
    url: { type: coda.ValueType.String },
  },
  displayProperty: 'name',
});

export type SalesHistoryResult = coda.SchemaType<typeof SalesHistorySchema>;
