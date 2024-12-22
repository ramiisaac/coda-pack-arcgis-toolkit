import * as coda from '@codahq/packs-sdk';
import { ArcGISHelper } from '../helpers/arcgis';
import { GisRestServicesDirectorySchema } from '../schemas/GisRestServicesDirectorySchema';
import { ArcGISResponse } from '../types/common';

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

interface GisRestServicesDirectoryModel {
  id: string;
  name: string;
  type: string;
  url: string;
  description: string;
  version: string;
  serviceCount: number;
  featureServiceCount: number;
  mapServiceCount: number;
  imageServiceCount: number;
  geometryServiceCount: number;
  geoprocessingServiceCount: number;
  networkServiceCount: number;
  geocodingServiceCount: number;
  streamServiceCount: number;
  vectorTileServiceCount: number;
  sceneServiceCount: number;
}

function formatDirectory(data: ArcGISServiceDirectory, baseUrl: string): GisRestServicesDirectoryModel {
  const now = new Date().toISOString();
  const services = data.services || [];
  const serviceCounts = services.reduce(
    (acc, service) => {
      acc.serviceCount++;
      switch (service.type) {
        case 'FeatureServer':
          acc.featureServiceCount++;
          break;
        case 'MapServer':
          acc.mapServiceCount++;
          break;
        case 'ImageServer':
          acc.imageServiceCount++;
          break;
        case 'GeometryServer':
          acc.geometryServiceCount++;
          break;
        case 'GeoprocessingServer':
          acc.geoprocessingServiceCount++;
          break;
        case 'NetworkServer':
          acc.networkServiceCount++;
          break;
        case 'GeocodingServer':
          acc.geocodingServiceCount++;
          break;
        case 'StreamServer':
          acc.streamServiceCount++;
          break;
        case 'VectorTileServer':
          acc.vectorTileServiceCount++;
          break;
        case 'SceneServer':
          acc.sceneServiceCount++;
          break;
      }
      return acc;
    },
    {
      serviceCount: 0,
      featureServiceCount: 0,
      mapServiceCount: 0,
      imageServiceCount: 0,
      geometryServiceCount: 0,
      geoprocessingServiceCount: 0,
      networkServiceCount: 0,
      geocodingServiceCount: 0,
      streamServiceCount: 0,
      vectorTileServiceCount: 0,
      sceneServiceCount: 0,
    },
  );

  return {
    id: baseUrl,
    name: data.name || 'ArcGIS Services Directory',
    type: 'ArcGIS Services Directory',
    url: baseUrl,
    description: data.description || '',
    version: data.currentVersion?.toString() || data.fullVersion || 'Unknown',
    serviceCount: serviceCounts.serviceCount,
    featureServiceCount: serviceCounts.featureServiceCount,
    mapServiceCount: serviceCounts.mapServiceCount,
    imageServiceCount: serviceCounts.imageServiceCount,
    geometryServiceCount: serviceCounts.geometryServiceCount,
    geoprocessingServiceCount: serviceCounts.geoprocessingServiceCount,
    networkServiceCount: serviceCounts.networkServiceCount,
    geocodingServiceCount: serviceCounts.geocodingServiceCount,
    streamServiceCount: serviceCounts.streamServiceCount,
    vectorTileServiceCount: serviceCounts.vectorTileServiceCount,
    sceneServiceCount: serviceCounts.sceneServiceCount,
  };
}

async function syncGisRestServicesDirectory(
  params: [string],
  context: coda.SyncExecutionContext,
): Promise<coda.SyncFormulaResult<string, string, typeof GisRestServicesDirectorySchema>> {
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

    const result = [formatDirectory(data as ArcGISServiceDirectory, normalizedUrl)];

    return {
      result,
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError('Failed to fetch services directory.');
  }
}

export const GisRestServicesDirectory: coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof GisRestServicesDirectorySchema,
  coda.SyncExecutionContext
> = {
  name: 'GisRestServicesDirectory',
  description: 'Lists information about an ArcGIS REST services directory.',
  identityName: 'id',
  schema: GisRestServicesDirectorySchema,
  formula: {
    name: 'SyncGisRestServicesDirectory',
    description: 'Syncs information about an ArcGIS REST services directory.',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'baseUrl',
        description: 'Base URL of the ArcGIS REST services directory.',
        required: true,
      }),
    ],
    execute: async (params: coda.ParamValues<coda.ParamDefs>, context: coda.SyncExecutionContext) => {
      const baseUrl = params[0] as string;
      return syncGisRestServicesDirectory([baseUrl], context);
    },
  },
  connectionRequirement: coda.ConnectionRequirement.Optional,
};
