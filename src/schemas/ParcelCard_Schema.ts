import * as coda from '@codahq/packs-sdk';

export const ParcelCard_Schema = coda.makeObjectSchema({
  properties: {
    name: { type: coda.ValueType.String },
    description: { type: coda.ValueType.String },
    address: { type: coda.ValueType.String },
    value: { type: coda.ValueType.Number },
    acres: { type: coda.ValueType.Number },
    zoning: { type: coda.ValueType.String },
    saleDate: { type: coda.ValueType.String },
    url: { type: coda.ValueType.String },
  },
  displayProperty: 'name',
});

export type ParcelCardResult = coda.SchemaType<typeof ParcelCard_Schema>;
