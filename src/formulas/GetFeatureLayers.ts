// ..src/formulas/GetFeatureLayers.ts

import * as coda from '@codahq/packs-sdk';

export const GetFeatureLayers = coda.makeFormula({
  name: 'GetFeatureLayers',
  description: 'Retrieves all feature layers from an ArcGIS REST service.',
  parameters: [],
  resultType: coda.ValueType.Array,
  items: coda.makeObjectSchema({
    properties: {
      name: { type: coda.ValueType.String },
    },
  }),
  execute: async context => {
    const executor = new GetFeatureLayers();
    return executor.execute(context);
  },
});
