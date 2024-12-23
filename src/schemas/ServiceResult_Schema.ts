import * as coda from '@codahq/packs-sdk';

export const ServiceResult_Schema = coda.makeObjectSchema({
  properties: {
    SERVICE_NAME: { type: coda.ValueType.String },
    SERVICE_TYPE: { type: coda.ValueType.String },
    SERVICE_URL: { type: coda.ValueType.String },
    DESCRIPTION: { type: coda.ValueType.String },
  },
  displayProperty: 'SERVICE_NAME',
});

export type ServiceResult = coda.SchemaType<typeof ServiceResult_Schema>;
