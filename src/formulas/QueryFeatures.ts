import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

interface QueryFeature {
  OBJECTID: number;
  ATTRIBUTES: Record<string, unknown>;
}

interface ArcGISQueryFeature {
  attributes: {
    OBJECTID: number;
    [key: string]: unknown;
  };
}

interface ArcGISQueryResponse {
  features?: ArcGISQueryFeature[];
  error?: {
    code: number;
    message: string;
  };
}

export const QueryFeatures = coda.makeFormula({
  name: 'QueryFeatures',
  description: 'Queries features from an ArcGIS service with specified fields and conditions.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Service Name',
      description: 'Name of the ArcGIS service.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Fields',
      description: 'Comma-separated list of fields to return.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Where Clause',
      description: 'SQL WHERE clause to filter features.',
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'Max Results',
      description: 'Maximum number of results to return.',
      required: false,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        OBJECTID: { type: coda.ValueType.Number },
        ATTRIBUTES: { 
          type: coda.ValueType.Object,
          properties: {},
          allowExtra: true,
        },
      },
      displayProperty: 'OBJECTID',
    }),
  }),
  execute: async function (
    [serviceName, fields, whereClause, maxResults]: [string, string, string | undefined, number | undefined],
    context: coda.ExecutionContext
  ): Promise<QueryFeature[]> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer/0/query`;
      const params = {
        f: 'json',
        where: whereClause || '1=1',
        outFields: fields,
        returnGeometry: false,
        resultRecordCount: maxResults,
      };

      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });

      const data = response.body as ArcGISQueryResponse;
      
      if (data.error) {
        throw new coda.UserVisibleError(`ArcGIS Error: ${data.error.message}`);
      }

      if (!data.features || !Array.isArray(data.features)) {
        throw new coda.UserVisibleError('No features found or invalid response from ArcGIS service.');
      }

      return data.features.map((feature: ArcGISQueryFeature) => ({
        OBJECTID: feature.attributes.OBJECTID,
        ATTRIBUTES: feature.attributes,
      }));
    } catch (error) {
      return handleArcGISError(error);
    }
  },
}); 