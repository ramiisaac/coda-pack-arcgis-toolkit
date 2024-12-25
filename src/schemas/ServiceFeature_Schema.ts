// ../src/schemas/ServiceFeatureSchema.ts

import * as coda from '@codahq/packs-sdk';

export const ServiceFeature_Schema = coda.makeSchema({
  type: coda.ValueType.Array,
  items: coda.makeObjectSchema({
    properties: {
      OBJECTID: { type: coda.ValueType.Number },
      ATTRIBUTES: coda.makeObjectSchema({
        properties: {},
      }),
      GEOMETRY: { type: coda.ValueType.String },
    },
  }),
});
