import * as coda from '@codahq/packs-sdk';
import { makeObjectSchema } from '../helpers/schema';

export const ArcGISGeometry_Schema = makeObjectSchema({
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
