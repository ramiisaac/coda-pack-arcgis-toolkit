import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError, normalizeServiceUrl } from '../helpers';
import { AllGisServicesSchema } from '../schemas/AllGisServicesSchema';

export const AllGisServices = coda.makeSyncTable({
  name: 'AllGISServices',
  description: 'Lists all discovered ArcGIS services with detailed information.',
  identityName: 'AllGisServices',
  schema: coda.makeObjectSchema(AllGisServicesSchema),
  formula: {
    name: 'SyncAllGisServices',
    description: 'Syncs all discovered ArcGIS services.',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'baseUrl',
        description: 'Base URL of the GIS REST services directory.',
        required: true,
      }),
    ],
    execute: async function ([baseUrl], context) {
      try {
        const normalizedUrl = normalizeServiceUrl(baseUrl);
        const params = {
          f: 'json',
        };
        const queryParams = buildQueryParams(params);
        const response = await context.fetcher.fetch({
          method: 'GET',
          url: coda.withQueryParams(normalizedUrl, queryParams),
        });

        const serviceInfo = response.body;
        const services = serviceInfo.services || [];
        const allServices: any[] = [];

        // Process each service
        for (const service of services) {
          const serviceUrl = `${normalizedUrl}/${service.name}/${service.type}`;
          const serviceResponse = await context.fetcher.fetch({
            method: 'GET',
            url: coda.withQueryParams(serviceUrl, params),
          });
          const serviceDetails = serviceResponse.body;

          // Get layers if available
          let layers: any[] = [];
          let tables: any[] = [];
          if (serviceDetails.layers) {
            layers = serviceDetails.layers.map((layer: any) => ({
              id: layer.id,
              name: layer.name,
              type: layer.type,
              geometryType: layer.geometryType,
            }));
          }
          if (serviceDetails.tables) {
            tables = serviceDetails.tables.map((table: any) => ({
              id: table.id,
              name: table.name,
              type: table.type,
            }));
          }

          allServices.push({
            id: `${service.name}_${service.type}`,
            name: service.name,
            type: service.type,
            url: serviceUrl,
            serviceType: serviceDetails.serviceType || service.type,
            serviceProvider: serviceDetails.serviceProvider || '',
            description: serviceDetails.description || '',
            version: serviceDetails.currentVersion || '',
            status: serviceDetails.status || 'unknown',
            lastUpdated: serviceDetails.lastModified || '',
            capabilities: serviceDetails.capabilities?.split(',') || [],
            layers,
            tables,
            metadata: {
              title: serviceDetails.documentInfo?.Title || '',
              summary: serviceDetails.documentInfo?.Summary || '',
              description: serviceDetails.documentInfo?.Description || '',
              credits: serviceDetails.documentInfo?.Credits || '',
              useLimitations: serviceDetails.documentInfo?.Use_Limitations || '',
              extent: JSON.stringify(serviceDetails.fullExtent || {}),
              scaleRange: `${serviceDetails.minScale || 0} - ${serviceDetails.maxScale || 0}`,
            },
            security: {
              authentication: serviceDetails.authenticationMode || '',
              accessControl: serviceDetails.accessControl || '',
              protocol: serviceDetails.supportedProtocols || '',
            },
            statistics: {
              numberOfRecords: serviceDetails.maxRecordCount || 0,
              lastUpdate: serviceDetails.lastModified || '',
              updateFrequency: serviceDetails.timeInfo?.updateFrequency || '',
              averageResponseTime: serviceDetails.averageResponseTime || 0,
            },
            configuration: {
              maxRecordCount: serviceDetails.maxRecordCount || 1000,
              supportedQueryFormats: serviceDetails.supportedQueryFormats || '',
              capabilities: serviceDetails.capabilities || '',
              supportsTimeFiltering: serviceDetails.timeInfo?.hasLiveData || false,
              supportsStatistics: serviceDetails.supportsStatistics || false,
              supportsSpatialFiltering: serviceDetails.supportsSpatialFiltering || false,
            },
            contact: {
              name: serviceDetails.documentInfo?.Author || '',
              organization: serviceDetails.documentInfo?.Organization || '',
              position: serviceDetails.documentInfo?.Position || '',
              phone: serviceDetails.documentInfo?.Phone || '',
              email: serviceDetails.documentInfo?.Email || '',
              address: serviceDetails.documentInfo?.Address || '',
            },
          });
        }
        return {
          result: allServices,
        };
      } catch (error) {
        handleArcGISError(error);
      }
    },
  },
});