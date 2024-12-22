import * as coda from '@codahq/packs-sdk';
import { makeObjectSchema } from '../helpers/schema';

export const ArcGISGeometrySchema = makeObjectSchema({
  type: {
    type: coda.ValueType.String,
    description: 'The type of geometry',
    codaType: coda.ValueHintType.SelectList,
    options: [
      { display: 'Point', value: 'Point' },
      { display: 'Polygon', value: 'Polygon' },
      { display: 'Polyline', value: 'Polyline' },
    ],
  },
  coordinates: {
    type: coda.ValueType.Array,
    description: 'The coordinates of the geometry',
    items: { type: coda.ValueType.Number },
  },
});

export const ArcGISFeatureSchema = makeObjectSchema({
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
