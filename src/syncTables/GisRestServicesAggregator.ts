import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError, normalizeServiceUrl } from '../helpers';
import { GisRestServicesAggregatorSchema } from '../schemas/GisRestServicesAggregatorSchema';

export const GisRestServicesAggregator = coda.makeSyncTable({
  name: 'GisRestServicesAggregator',
  description: 'Aggregates information from multiple ArcGIS REST services.',
  identityName: 'GisRestServicesAggregator',
  schema: GisRestServicesAggregatorSchema,
  formula: {
    name: 'SyncGisRestServicesAggregator',
    description: 'Syncs aggregated information from multiple ArcGIS REST services.',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.StringArray,
        name: 'serviceUrls',
        description: 'Array of ArcGIS service URLs to aggregate.',
        required: true,
      }),
    ],
    execute: async function ([serviceUrls], context) {
      try {
        const aggregatedServices: any[] = [];
        
        for (const url of serviceUrls) {
          const normalizedUrl = normalizeServiceUrl(url);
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
          const folders = serviceInfo.folders || [];

          // Process each service
          for (const service of services) {
            const serviceResponse = await context.fetcher.fetch({
              method: 'GET',
              url: coda.withQueryParams(`${normalizedUrl}/${service.name}/${service.type}`, params),
            });
            const serviceDetails = serviceResponse.body;

            aggregatedServices.push({
              id: `${url}_${service.name}`,
              name: service.name,
              type: service.type,
              url: `${normalizedUrl}/${service.name}/${service.type}`,
              provider: serviceDetails.provider || '',
              description: serviceDetails.description || '',
              status: serviceDetails.status || 'unknown',
              lastUpdated: serviceDetails.lastUpdated || '',
              totalServices: services.length,
              activeServices: services.filter((s: any) => s.status === 'active').length,
              inactiveServices: services.filter((s: any) => s.status !== 'active').length,
              serviceTypes: Array.from(new Set(services.map((s: any) => s.type))),
              categories: folders,
              tags: serviceDetails.tags || [],
              metadata: JSON.stringify(serviceDetails.metadata || {}),
              authentication: {
                type: serviceDetails.authenticationMode || '',
                required: serviceDetails.requiresAuthentication || false,
                methods: serviceDetails.supportedAuthenticationMethods || [],
              },
              usage: {
                totalRequests: serviceDetails.usage?.totalRequests || 0,
                averageResponseTime: serviceDetails.usage?.averageResponseTime || 0,
                lastAccessDate: serviceDetails.usage?.lastAccessDate || '',
                activeUsers: serviceDetails.usage?.activeUsers || 0,
              },
              settings: {
                maxRecordCount: serviceDetails.maxRecordCount || 1000,
                supportedFormats: serviceDetails.supportedFormats || [],
                defaultFormat: serviceDetails.defaultFormat || 'json',
                cacheEnabled: serviceDetails.cacheEnabled || false,
                cacheDuration: serviceDetails.cacheDuration || 0,
              },
              contact: {
                name: serviceDetails.contact?.name || '',
                email: serviceDetails.contact?.email || '',
                phone: serviceDetails.contact?.phone || '',
                organization: serviceDetails.contact?.organization || '',
              },
            });
          }
        }

        return {
          result: aggregatedServices
        };
      } catch (error) {
        handleArcGISError(error);
      }
    },
  },
}); 