import * as coda from '@codahq/packs-sdk';
import { generateResultType } from '../helpers/schemaHelper';

export const AllGisServices_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: { type: coda.ValueType.String, required: true },
    name: { type: coda.ValueType.String, required: true },
    type: { type: coda.ValueType.String, required: true },
    url: { type: coda.ValueType.String, required: true },
    description: { type: coda.ValueType.String },
    status: { type: coda.ValueType.String },
    lastUpdated: { type: coda.ValueType.String, codaType: coda.ValueHintType.DateTime },
    capabilities: {
      type: coda.ValueType.Array,
      items: { type: coda.ValueType.String },
    },
    metadata: { type: coda.ValueType.String },
    authentication: {
      type: coda.ValueType.Object,
      properties: {
        type: { type: coda.ValueType.String },
        required: { type: coda.ValueType.Boolean },
        methods: {
          type: coda.ValueType.Array,
          items: { type: coda.ValueType.String },
        },
      },
    },
  },
  displayProperty: 'name',
  idProperty: 'id',
  featuredProperties: ['name', 'type', 'url', 'status'],
});

export const AllGisServicesResult = generateResultType(AllGisServices_Schema);
