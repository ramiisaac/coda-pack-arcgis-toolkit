import * as coda from '@codahq/packs-sdk';

export const CountResponse_Schema = coda.makeObjectSchema({
  properties: {
    count: { type: coda.ValueType.Number },
  },
  displayProperty: 'count',
});

export type CountResponse = coda.SchemaType<typeof CountResponse_Schema>;
