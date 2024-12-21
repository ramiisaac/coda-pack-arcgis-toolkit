import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError, normalizeServiceUrl } from '../helpers';
import { GisRestServicesDirectorySchema } from '../schemas/GisRestServicesDirectorySchema';

interface ServiceResponse {
  services?: Array<{
    name: string;
    type: string;
    description?: string;
    copyrightText?: string;
    capabilities?: string;
    maxRecordCount?: number;
    supportedQueryFormats?: string;
    hasVersionedData?: boolean;
    supportsDisconnectedEditing?: boolean;
    hasStaticData?: boolean;
    geometryType?: string;
    minScale?: number;
    maxScale?: number;
    extent?: unknown;
    spatialReference?: unknown;
    drawingInfo?: unknown;
    hasAttachments?: boolean;
    htmlPopupType?: string;
    displayField?: string;
    typeIdField?: string;
    relationships?: unknown[];
    canModifyLayer?: boolean;
    canScaleSymbols?: boolean;
    hasLabels?: boolean;
    timeInfo?: unknown;
    dateFieldsTimeReference?: unknown;
    defaultVisibility?: boolean;
    isDataVersioned?: boolean;
    supportsRollbackOnFailureParameter?: boolean;
    globalIdField?: string;
    objectIdField?: string;
  }>;
}

export const GisRestServicesDirectory = coda.makeSyncTable({
  name: 'GisRestServicesDirectory',
  description: 'Lists all available services in the ArcGIS REST services directory.',
  identityName: 'GisRestServicesDirectory',
  schema: GisRestServicesDirectorySchema,
  formula: {
    name: 'SyncGisRestServicesDirectory',
    description: 'Syncs the GIS REST services directory.',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'baseUrl',
        description: 'Base URL of the GIS REST services directory.',
        required: true,
      }),
    ],
    execute: async function (
      [baseUrl],
      context,
    ) {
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

        const services = (response.body as ServiceResponse).services || [];
        return {
          result: services.map((service) => ({
            id: service.name,
            name: service.name,
            type: service.type,
            url: `${normalizedUrl}/${service.name}/${service.type}`,
            parentUrl: normalizedUrl,
            description: service.description || '',
            copyrightText: service.copyrightText || '',
            capabilities: service.capabilities || '',
            maxRecordCount: service.maxRecordCount || 0,
            supportedQueryFormats: service.supportedQueryFormats || '',
            hasVersionedData: service.hasVersionedData || false,
            supportsDisconnectedEditing: service.supportsDisconnectedEditing || false,
            hasStaticData: service.hasStaticData || false,
            geometryType: service.geometryType || '',
            minScale: service.minScale || 0,
            maxScale: service.maxScale || 0,
            extent: JSON.stringify(service.extent || {}),
            spatialReference: JSON.stringify(service.spatialReference || {}),
            drawingInfo: JSON.stringify(service.drawingInfo || {}),
            hasAttachments: service.hasAttachments || false,
            htmlPopupType: service.htmlPopupType || '',
            displayField: service.displayField || '',
            typeIdField: service.typeIdField || '',
            relationships: JSON.stringify(service.relationships || []),
            canModifyLayer: service.canModifyLayer || false,
            canScaleSymbols: service.canScaleSymbols || false,
            hasLabels: service.hasLabels || false,
            timeInfo: JSON.stringify(service.timeInfo || {}),
            dateFieldsTimeReference: JSON.stringify(service.dateFieldsTimeReference || {}),
            defaultVisibility: service.defaultVisibility ?? true,
            isDataVersioned: service.isDataVersioned || false,
            supportsRollbackOnFailureParameter: service.supportsRollbackOnFailureParameter || false,
            globalIdField: service.globalIdField || '',
            objectIdField: service.objectIdField || '',
          }))
        };
      } catch (error) {
        handleArcGISError(error);
      }
    },
  },
});