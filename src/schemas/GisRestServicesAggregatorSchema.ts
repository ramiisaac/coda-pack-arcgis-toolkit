import * as coda from '@codahq/packs-sdk';

export const GisRestServicesAggregatorSchema = coda.makeObjectSchema({
  properties: {
    id: { type: coda.ValueType.String, fromKey: 'id', required: true },
    name: { type: coda.ValueType.String, fromKey: 'name', required: true },
    type: { type: coda.ValueType.String, fromKey: 'type', required: true },
    url: { type: coda.ValueType.String, fromKey: 'url', required: true },
    provider: { type: coda.ValueType.String, fromKey: 'provider' },
    description: { type: coda.ValueType.String, fromKey: 'description' },
    status: { type: coda.ValueType.String, fromKey: 'status' },
    lastUpdated: { type: coda.ValueType.String, fromKey: 'lastUpdated' },
    totalServices: { type: coda.ValueType.Number, fromKey: 'totalServices' },
    activeServices: { type: coda.ValueType.Number, fromKey: 'activeServices' },
    inactiveServices: { type: coda.ValueType.Number, fromKey: 'inactiveServices' },
    serviceTypes: {
      type: coda.ValueType.Array,
      items: { type: coda.ValueType.String },
    },
    categories: {
      type: coda.ValueType.Array,
      items: { type: coda.ValueType.String },
    },
    tags: {
      type: coda.ValueType.Array,
      items: { type: coda.ValueType.String },
    },
    metadata: { type: coda.ValueType.String, fromKey: 'metadata' },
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
    usage: {
      type: coda.ValueType.Object,
      properties: {
        totalRequests: { type: coda.ValueType.Number },
        averageResponseTime: { type: coda.ValueType.Number },
        lastAccessDate: { type: coda.ValueType.String },
        activeUsers: { type: coda.ValueType.Number },
      },
    },
    settings: {
      type: coda.ValueType.Object,
      properties: {
        maxRecordCount: { type: coda.ValueType.Number },
        supportedFormats: {
          type: coda.ValueType.Array,
          items: { type: coda.ValueType.String },
        },
        defaultFormat: { type: coda.ValueType.String },
        cacheEnabled: { type: coda.ValueType.Boolean },
        cacheDuration: { type: coda.ValueType.Number },
      },
    },
    contact: {
      type: coda.ValueType.Object,
      properties: {
        name: { type: coda.ValueType.String },
        email: { type: coda.ValueType.String },
        phone: { type: coda.ValueType.String },
        organization: { type: coda.ValueType.String },
      },
    },
  },
  displayProperty: 'name',
  idProperty: 'id',
  featuredProperties: ['name', 'type', 'url', 'status'],
}); 