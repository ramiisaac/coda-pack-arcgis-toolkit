import * as coda from '@codahq/packs-sdk';

export const AllGisServicesSchema = coda.makeObjectSchema({
  properties: {
    id: { type: coda.ValueType.String, fromKey: 'id', required: true },
    name: { type: coda.ValueType.String, fromKey: 'name', required: true },
    type: { type: coda.ValueType.String, fromKey: 'type', required: true },
    url: { type: coda.ValueType.String, fromKey: 'url', required: true },
    serviceType: { type: coda.ValueType.String, fromKey: 'serviceType' },
    serviceProvider: { type: coda.ValueType.String, fromKey: 'serviceProvider' },
    description: { type: coda.ValueType.String, fromKey: 'description' },
    version: { type: coda.ValueType.String, fromKey: 'version' },
    status: { type: coda.ValueType.String, fromKey: 'status' },
    lastUpdated: { type: coda.ValueType.String, fromKey: 'lastUpdated' },
    capabilities: {
      type: coda.ValueType.Array,
      items: { type: coda.ValueType.String },
    },
    layers: {
      type: coda.ValueType.Array,
      items: coda.makeObjectSchema({
        properties: {
          id: { type: coda.ValueType.Number },
          name: { type: coda.ValueType.String },
          type: { type: coda.ValueType.String },
          geometryType: { type: coda.ValueType.String },
        },
      }),
    },
    tables: {
      type: coda.ValueType.Array,
      items: coda.makeObjectSchema({
        properties: {
          id: { type: coda.ValueType.Number },
          name: { type: coda.ValueType.String },
          type: { type: coda.ValueType.String },
        },
      }),
    },
    metadata: {
      type: coda.ValueType.Object,
      properties: {
        title: { type: coda.ValueType.String },
        summary: { type: coda.ValueType.String },
        description: { type: coda.ValueType.String },
        credits: { type: coda.ValueType.String },
        use_limitations: { type: coda.ValueType.String },
        extent: { type: coda.ValueType.String },
        scale_range: { type: coda.ValueType.String },
      },
    },
    security: {
      type: coda.ValueType.Object,
      properties: {
        authentication: { type: coda.ValueType.String },
        access_control: { type: coda.ValueType.String },
        protocol: { type: coda.ValueType.String },
      },
    },
    statistics: {
      type: coda.ValueType.Object,
      properties: {
        numberOfRecords: { type: coda.ValueType.Number },
        lastUpdate: { type: coda.ValueType.String },
        updateFrequency: { type: coda.ValueType.String },
        averageResponseTime: { type: coda.ValueType.Number },
      },
    },
    configuration: {
      type: coda.ValueType.Object,
      properties: {
        maxRecordCount: { type: coda.ValueType.Number },
        supportedQueryFormats: { type: coda.ValueType.String },
        capabilities: { type: coda.ValueType.String },
        supportsTimeFiltering: { type: coda.ValueType.Boolean },
        supportsStatistics: { type: coda.ValueType.Boolean },
        supportsSpatialFiltering: { type: coda.ValueType.Boolean },
      },
    },
    contact: {
      type: coda.ValueType.Object,
      properties: {
        name: { type: coda.ValueType.String },
        organization: { type: coda.ValueType.String },
        position: { type: coda.ValueType.String },
        phone: { type: coda.ValueType.String },
        email: { type: coda.ValueType.String },
        address: { type: coda.ValueType.String },
      },
    },
  },
  displayProperty: 'name',
  idProperty: 'id',
  featuredProperties: ['name', 'type', 'url', 'status'],
}); 