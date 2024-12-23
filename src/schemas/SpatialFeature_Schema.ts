import * as coda from '@codahq/packs-sdk';

export const SpatialFeature_Schema = coda.makeObjectSchema({
  properties: {
    OBJECTID: { type: coda.ValueType.Number },
    DISTANCE: { type: coda.ValueType.Number },
    ATTRIBUTES: {
      type: coda.ValueType.Object,
      properties: {},
      allowExtra: true,
    },
    GEOMETRY: { type: coda.ValueType.String },
  },
  displayProperty: 'OBJECTID',
  idProperty: 'OBJECTID',
  featuredProperties: ['OBJECTID', 'DISTANCE', 'GEOMETRY'],
});

export type SpatialFeature = coda.SchemaType<typeof SpatialFeature_Schema>;
