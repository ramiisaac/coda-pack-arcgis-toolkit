import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers';

interface ServiceField {
  NAME: string;
  TYPE: string;
  ALIAS: string;
  NULLABLE: boolean;
  EDITABLE: boolean;
}

interface ServiceMetadata {
  NAME: string;
  TYPE: string;
  DESCRIPTION: string;
  FIELDS: ServiceField[];
  CAPABILITIES: string[];
  MAX_RECORD_COUNT: number;
  SUPPORTED_QUERIES: string[];
}

interface ArcGISField {
  name: string;
  type: string;
  alias?: string;
  nullable?: boolean;
  editable?: boolean;
}

interface ArcGISMetadata {
  name?: string;
  type?: string;
  description?: string;
  fields?: ArcGISField[];
  capabilities?: string;
  maxRecordCount?: number;
  supportedQueryFormats?: string;
  error?: {
    code: number;
    message: string;
  };
}

export const InspectService = coda.makeFormula({
  name: 'InspectService',
  description: 'Retrieves metadata about an ArcGIS service.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Service Name',
      description: 'Name of the ArcGIS service.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeObjectSchema({
    properties: {
      NAME: { type: coda.ValueType.String },
      TYPE: { type: coda.ValueType.String },
      DESCRIPTION: { type: coda.ValueType.String },
      FIELDS: {
        type: coda.ValueType.Array,
        items: coda.makeObjectSchema({
          properties: {
            NAME: { type: coda.ValueType.String },
            TYPE: { type: coda.ValueType.String },
            ALIAS: { type: coda.ValueType.String },
            NULLABLE: { type: coda.ValueType.Boolean },
            EDITABLE: { type: coda.ValueType.Boolean },
          },
          displayProperty: 'NAME',
        }),
      },
      CAPABILITIES: { 
        type: coda.ValueType.Array, 
        items: { type: coda.ValueType.String },
      },
      MAX_RECORD_COUNT: { type: coda.ValueType.Number },
      SUPPORTED_QUERIES: { 
        type: coda.ValueType.Array, 
        items: { type: coda.ValueType.String },
      },
    },
    displayProperty: 'NAME',
  }),
  execute: async function (
    [serviceName]: [string],
    context: coda.ExecutionContext
  ): Promise<ServiceMetadata> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer/0?f=json`;
      const response = await context.fetcher.fetch({
        method: 'GET',
        url,
      });

      const metadata = response.body as ArcGISMetadata;
      
      if (metadata.error) {
        throw new coda.UserVisibleError(`ArcGIS Error: ${metadata.error.message}`);
      }

      if (!metadata.name) {
        throw new coda.UserVisibleError('Service metadata not found or invalid.');
      }

      return {
        NAME: metadata.name,
        TYPE: metadata.type || 'Unknown',
        DESCRIPTION: metadata.description || '',
        FIELDS: (metadata.fields || []).map((field) => ({
          NAME: field.name,
          TYPE: field.type,
          ALIAS: field.alias || '',
          NULLABLE: field.nullable ?? false,
          EDITABLE: field.editable ?? false,
        })),
        CAPABILITIES: metadata.capabilities ? 
          metadata.capabilities.split(',').map(cap => cap.trim()) : [],
        MAX_RECORD_COUNT: metadata.maxRecordCount || 1000,
        SUPPORTED_QUERIES: metadata.supportedQueryFormats ? 
          metadata.supportedQueryFormats.split(',').map(fmt => fmt.trim()) : [],
      };
    } catch (error) {
      return handleArcGISError(error);
    }
  },
}); 