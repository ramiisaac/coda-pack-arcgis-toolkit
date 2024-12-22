import * as coda from '@codahq/packs-sdk';
import { ArcGISHelper } from '../helpers/arcgis';
import { GisRestServicesAggregatorSchema } from '../schemas/GisRestServicesAggregatorSchema';
import { ArcGISResponse } from '../types/common';

interface GisRestServiceAggregator {
  id: string;
  name: string;
  type: string;
  provider: string;
  lastUpdated: string;
  totalServices: number;
  activeServices: number;
  inactiveServices: number;
  serviceTypes: string[];
  url: string;
}

interface ArcGISServiceDirectory {
  currentVersion?: number;
  fullVersion?: string;
  name?: string;
  description?: string;
  services?: Array<{
    name: string;
    type: string;
    url: string;
  }>;
  folders?: string[];
  capabilities?: string[];
  supportedQueryFormats?: string;
  maxRecordCount?: number;
  maxImageWidth?: number;
  maxImageHeight?: number;
  maxDownloadSize?: number;
  maxExportTilesCount?: number;
  maxUserConcurrency?: number;
  authenticationMode?: string;
  sslRequired?: boolean;
  corsEnabled?: boolean;
  cacheControlEnabled?: boolean;
  compressionEnabled?: boolean;
  status?: string;
  provider?: string;
  contactInformation?: {
    name?: string;
    organization?: string;
    position?: string;
    phone?: string;
    email?: string;
    address?: string;
  };
}

function formatAggregator(data: ArcGISServiceDirectory, baseUrl: string): GisRestServiceAggregator {
  const now = new Date().toISOString();
  const services = data.services || [];
  const serviceCounts = services.reduce(
    (acc, service) => {
      acc.totalServices++;
      if (service.type) {
        acc.serviceTypes.add(service.type);
      }
      return acc;
    },
    {
      totalServices: 0,
      serviceTypes: new Set<string>(),
    },
  );

  return {
    id: baseUrl,
    name: data.name || 'ArcGIS Services',
    type: 'ArcGIS Services',
    provider: data.provider || '',
    lastUpdated: now,
    totalServices: serviceCounts.totalServices,
    activeServices: serviceCounts.totalServices,
    inactiveServices: 0,
    serviceTypes: Array.from(serviceCounts.serviceTypes),
    url: baseUrl,
  };
}

async function syncGisRestServicesAggregator(
  params: [string],
  context: coda.SyncExecutionContext,
): Promise<coda.SyncFormulaResult<string, string, typeof GisRestServicesAggregatorSchema>> {
  const [baseUrl] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(baseUrl);

  try {
    const response = await context.fetcher.fetch({
      method: 'GET',
      url: `${normalizedUrl}?f=json`,
    });

    const data = response.body as ArcGISResponse;
    if (!data) {
      throw new coda.UserVisibleError('Invalid response from ArcGIS server.');
    }

    const result = [formatAggregator(data as ArcGISServiceDirectory, normalizedUrl)];

    return {
      result,
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError('Failed to fetch services.');
  }
}

export const GisRestServicesAggregator: coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof GisRestServicesAggregatorSchema,
  coda.SyncExecutionContext
> = {
  name: 'GisRestServicesAggregator',
  description: 'Aggregates information about all ArcGIS REST services in a directory.',
  identityName: 'id',
  schema: GisRestServicesAggregatorSchema,
  formula: {
    name: 'SyncGisRestServicesAggregator',
    description: 'Syncs aggregated information about ArcGIS REST services.',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'baseUrl',
        description: 'Base URL of the ArcGIS REST services directory.',
        required: true,
      }),
    ],
    execute: async (params, context) => {
      const baseUrl = params[0] as string;
      return syncGisRestServicesAggregator([baseUrl], context);
    },
  },
  connectionRequirement: coda.ConnectionRequirement.Optional,
};
