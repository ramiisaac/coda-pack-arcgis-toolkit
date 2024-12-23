import * as coda from '@codahq/packs-sdk';

export const GisFeatureLayers_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: { type: coda.ValueType.String, required: true },
    layerId: { type: coda.ValueType.Number, required: true },
    name: { type: coda.ValueType.String, required: true },
    type: { type: coda.ValueType.String, required: true },
    description: { type: coda.ValueType.String },
    geometryType: { type: coda.ValueType.String },
    hasZ: { type: coda.ValueType.Boolean },
    hasM: { type: coda.ValueType.Boolean },
    capabilities: {
      type: coda.ValueType.Array,
      items: { type: coda.ValueType.String },
    },
    defaultVisibility: { type: coda.ValueType.Boolean },
    minScale: { type: coda.ValueType.Number },
    maxScale: { type: coda.ValueType.Number },
    extent: { type: coda.ValueType.String },
    drawingInfo: { type: coda.ValueType.String },
    relationships: {
      type: coda.ValueType.Array,
      items: {
        type: coda.ValueType.Object,
        properties: {
          id: { type: coda.ValueType.Number },
          name: { type: coda.ValueType.String },
          relatedTableId: { type: coda.ValueType.Number },
          cardinality: { type: coda.ValueType.String },
          role: { type: coda.ValueType.String },
        },
      },
    },
    metadata: { type: coda.ValueType.String },
  },
  displayProperty: 'name',
  idProperty: 'id',
  featuredProperties: ['name', 'type', 'geometryType', 'description'],
});
