import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

interface ServiceResult {
  SERVICE_NAME: string;
  SERVICE_TYPE: string;
  SERVICE_URL: string;
  DESCRIPTION: string;
}

interface ArcGISService {
  name: string;
  type: string;
  url: string;
  description?: string;
}

interface ServicesResponse {
  services?: ArcGISService[];
}

export const AvailableServices = coda.makeFormula({
  name: 'AvailableServices',
  description: 'Lists all available ArcGIS services in the specified GIS directory.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Base URL',
      description: 'Base URL of the GIS directory.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        SERVICE_NAME: { type: coda.ValueType.String },
        SERVICE_TYPE: { type: coda.ValueType.String },
        SERVICE_URL: { type: coda.ValueType.String },
        DESCRIPTION: { type: coda.ValueType.String },
      },
      displayProperty: 'SERVICE_NAME',
    })
  }),
  execute: async function (
    [baseUrl]: [string],
    context: coda.ExecutionContext
  ): Promise<ServiceResult[]> {
    try {
      const url = `${baseUrl}?f=json`;
      const params = {};
      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });

      const data = response.body as ServicesResponse;
      if (!data.services || data.services.length === 0) {
        throw new coda.UserVisibleError('No services found in the specified directory.');
      }

      return data.services.map((service) => {
        const serviceType = service.type || '';
        const serviceTypeShort = serviceType.split('/').pop() || '';
        return {
          SERVICE_NAME: service.name,
          SERVICE_TYPE: serviceTypeShort,
          SERVICE_URL: service.url,
          DESCRIPTION: service.description || '',
        };
      });
    } catch (error) {
      return handleArcGISError(error);
    }
  },
}); 