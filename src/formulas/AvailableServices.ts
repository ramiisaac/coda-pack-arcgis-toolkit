import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers/arcgis';
import { ServiceResult, ServiceResult_Schema } from '../schemas/ServiceResult_Schema';
import { QueryParameters } from '../types/common';

interface ArcGISService {
  name: string;
  type: string;
  url: string;
  description?: string;
}

interface ArcGISServicesResponse {
  services: ArcGISService[];
}

export const AvailableServices = coda.makeFormula({
  name: 'AvailableServices',
  description: 'Lists available services from an ArcGIS server.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'baseUrl',
      description: 'Base URL of the ArcGIS server',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: ServiceResult_Schema,
  execute: async function ([baseUrl]: [string], context: coda.ExecutionContext): Promise<ServiceResult[]> {
    try {
      const url = `${baseUrl}?f=json`;
      const params: QueryParameters = {
        f: 'json',
        where: '1=1',
        outFields: '*',
        returnGeometry: false,
      };
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, params),
      });

      const data = response.body as ArcGISServicesResponse;
      if (!data.services || data.services.length === 0) {
        throw new coda.UserVisibleError('No services found in the specified directory.');
      }

      return data.services.map(service => {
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
      return handleArcGISError(error as any);
    }
  },
});
