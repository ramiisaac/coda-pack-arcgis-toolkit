import * as coda from '@codahq/packs-sdk';

export const GisFeatureLayerFeatureGeometry_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: { type: coda.ValueType.String, required: true },
    featureId: { type: coda.ValueType.Number, required: true },
    objectId: { type: coda.ValueType.Number, required: true },
    geometryType: { type: coda.ValueType.String, required: true },
    hasZ: { type: coda.ValueType.Boolean },
    hasM: { type: coda.ValueType.Boolean },
    spatialReference: {
      type: coda.ValueType.Object,
      properties: {
        wkid: { type: coda.ValueType.Number },
        latestWkid: { type: coda.ValueType.Number },
      },
    },
    x: { type: coda.ValueType.Number },
    y: { type: coda.ValueType.Number },
    z: { type: coda.ValueType.Number },
    m: { type: coda.ValueType.Number },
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
    points: {
      type: coda.ValueType.Array,
      items: {
        type: coda.ValueType.Array,
        items: { type: coda.ValueType.Number },
      },
    },
    extent: {
      type: coda.ValueType.Object,
      properties: {
        xmin: { type: coda.ValueType.Number },
        ymin: { type: coda.ValueType.Number },
        xmax: { type: coda.ValueType.Number },
        ymax: { type: coda.ValueType.Number },
      },
    },
    maxAllowableOffset: { type: coda.ValueType.Number },
  },
  displayProperty: 'objectId',
  idProperty: 'id',
  featuredProperties: ['objectId', 'geometryType', 'spatialReference'],
});
