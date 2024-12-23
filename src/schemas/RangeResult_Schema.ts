import * as coda from '@codahq/packs-sdk';

export const RangeResult_Schema = coda.makeObjectSchema({
  properties: {
    rangeLabel: { type: coda.ValueType.String },
    count: { type: coda.ValueType.Number },
    percentage: { type: coda.ValueType.Number },
  },
  displayProperty: 'rangeLabel',
});

export type RangeResult = coda.SchemaType<typeof RangeResult_Schema>;
