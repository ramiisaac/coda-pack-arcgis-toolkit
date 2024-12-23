import * as coda from '@codahq/packs-sdk';
import { makeObjectSchema } from '../helpers/schema';

export const ArcGISFeature_Schema = makeObjectSchema({
  attributes: {
    type: coda.ValueType.Object,
    description: 'The attributes of the feature',
    properties: {},
  },
  geometry: {
    type: coda.ValueType.Object,
    description: 'The geometry of the feature',
    properties: {
      x: { type: coda.ValueType.Number },
      y: { type: coda.ValueType.Number },
      rings: {
        type: coda.ValueType.Array,
        items: {
          type: coda.ValueType.Array,
          items: {
            type: coda.ValueType.Array,
            items: { type: coda.ValueType.Number },
          },
        },
      },
      paths: {
        type: coda.ValueType.Array,
        items: {
          type: coda.ValueType.Array,
          items: {
            type: coda.ValueType.Array,
            items: { type: coda.ValueType.Number },
          },
        },
      },
    },
  },
});
