import * as coda from '@codahq/packs-sdk';

export const CountResponseSchema = coda.makeObjectSchema({
  properties: {
    count: { type: coda.ValueType.Number },
  },
  displayProperty: 'count',
});

export type CountResponse = coda.SchemaType<typeof CountResponseSchema>;
