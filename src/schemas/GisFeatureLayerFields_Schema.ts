import * as coda from '@codahq/packs-sdk';

export const GisFeatureLayerFields_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: { type: coda.ValueType.String, required: true },
    featureId: { type: coda.ValueType.Number, required: true },
    fieldName: { type: coda.ValueType.String, required: true },
    alias: { type: coda.ValueType.String },
    type: { type: coda.ValueType.String, required: true },
    length: { type: coda.ValueType.Number },
    precision: { type: coda.ValueType.Number },
    scale: { type: coda.ValueType.Number },
    nullable: { type: coda.ValueType.Boolean },
    editable: { type: coda.ValueType.Boolean },
    domain: {
      type: coda.ValueType.Object,
      properties: {
        type: { type: coda.ValueType.String },
        name: { type: coda.ValueType.String },
        description: { type: coda.ValueType.String },
        codedValues: {
          type: coda.ValueType.Array,
          items: {
            type: coda.ValueType.Object,
            properties: {
              name: { type: coda.ValueType.String },
              code: { type: coda.ValueType.String },
            },
          },
        },
        range: {
          type: coda.ValueType.Object,
          properties: {
            min: { type: coda.ValueType.Number },
            max: { type: coda.ValueType.Number },
          },
        },
      },
    },
    defaultValue: { type: coda.ValueType.String },
    subtypes: {
      type: coda.ValueType.Array,
      items: {
        type: coda.ValueType.Object,
        properties: {
          code: { type: coda.ValueType.Number },
          name: { type: coda.ValueType.String },
          defaultValue: { type: coda.ValueType.String },
        },
      },
    },
  },
  displayProperty: 'fieldName',
  idProperty: 'id',
  featuredProperties: ['fieldName', 'type', 'alias', 'nullable', 'editable'],
});
