import * as coda from '@codahq/packs-sdk';

export const ListAllArcGISServices_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: { type: coda.ValueType.String },
    serviceName: { type: coda.ValueType.String },
    serviceType: { type: coda.ValueType.String },
    serviceUrl: { type: coda.ValueType.String },
    description: { type: coda.ValueType.String },
    version: { type: coda.ValueType.String },
  },
  displayProperty: 'serviceName',
  idProperty: 'id',
  featuredProperties: ['serviceName', 'serviceType', 'serviceUrl', 'version'],
});
