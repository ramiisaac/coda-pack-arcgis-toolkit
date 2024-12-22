import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers/arcgis';

interface ArcGISService {
  SERVICE_NAME: string;
  SERVICE_TYPE: string;
  SERVICE_URL: string;
  DESCRIPTION: string;
  VERSION: string;
}

interface ArcGISServiceResponse {
  name: string;
  type: string;
  url: string;
  description?: string;
  currentVersion?: string | number;
}

interface ArcGISServicesResponse {
  services?: ArcGISServiceResponse[];
  error?: {
    code: number;
    message: string;
  };
}

export const ListAllArcGISServices = coda.makeFormula({
  name: 'ListAllArcGISServices',
  description: 'Lists all available ArcGIS services.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Base URL',
      description: 'Base URL of the ArcGIS server.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Service Type',
      description: 'Type of service to filter by (e.g., FeatureServer, MapServer).',
      optional: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: coda.makeObjectSchema({
    properties: {
      SERVICE_NAME: { type: coda.ValueType.String },
      SERVICE_TYPE: { type: coda.ValueType.String },
      SERVICE_URL: { type: coda.ValueType.String },
      DESCRIPTION: { type: coda.ValueType.String },
      VERSION: { type: coda.ValueType.String },
    },
    displayProperty: 'SERVICE_NAME',
  }),
  execute: async function (
    [baseUrl, serviceType]: [string, string | undefined],
    context: coda.ExecutionContext,
  ): Promise<coda.SchemaType<typeof coda.makeObjectSchema>>[] {
    try {
      const url = `${baseUrl}/rest/services?f=json`;
      const response = await context.fetcher.fetch({
        method: 'GET',
        url,
      });

      const data = response.body as ArcGISServicesResponse;

      if (data.error) {
        throw new coda.UserVisibleError(`ArcGIS Error: ${data.error.message}`);
      }

      if (!data.services || !Array.isArray(data.services)) {
        throw new coda.UserVisibleError('No services found or invalid response from ArcGIS server.');
      }

      let services = data.services;

      // Filter by service type if specified
      if (serviceType) {
        services = services.filter((service: ArcGISServiceResponse) =>
          service.type.toLowerCase().includes(serviceType.toLowerCase()),
        );
      }

      if (services.length === 0) {
        throw new coda.UserVisibleError(
          serviceType
            ? `No services found matching type "${serviceType}".`
            : 'No services found on the specified server.',
        );
      }

      return services.map((service: ArcGISServiceResponse) => ({
        SERVICE_NAME: service.name,
        SERVICE_TYPE: service.type,
        SERVICE_URL: service.url,
        DESCRIPTION: service.description || '',
        VERSION: String(service.currentVersion || ''),
      }));
    } catch (error) {
      handleArcGISError(error);
      return [];
    }
  },
});
