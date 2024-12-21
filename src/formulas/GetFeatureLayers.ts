import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, normalizeServiceUrl } from '../helpers';
import { GisFeatureLayersSchema } from '../schemas/GisFeatureLayersSchema';

export const GetFeatureLayers = coda.makeFormula({
  resultType: coda.ValueType.Array,
  items: GisFeatureLayersSchema,
  name: 'GetFeatureLayers',
  description: 'Retrieves feature layers from a specified ArcGIS service.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'serviceUrl',
      description: 'The URL of the ArcGIS service.',
      suggestedValue: 'https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/USA_States/FeatureServer',
    }),
  ],
  execute: async function ([serviceUrl], context) {
    const normalizedUrl = normalizeServiceUrl(serviceUrl);
    const params = {
      f: 'json',
    };
    const queryParams = buildQueryParams(params);
    const response = await context.fetcher.fetch({
      method: 'GET',
      url: coda.withQueryParams(normalizedUrl, queryParams),
    });

    const layers = response.body.layers || [];
    return layers.map((layer: any) => ({
      id: `${layer.id}`,
      name: layer.name,
      type: layer.type,
      parentLayerId: layer.parentLayerId,
      defaultVisibility: layer.defaultVisibility,
      minScale: layer.minScale,
      maxScale: layer.maxScale,
      geometryType: layer.geometryType,
      objectIdField: layer.objectIdField,
      globalIdField: layer.globalIdField,
      displayField: layer.displayField,
      description: layer.description || '',
      copyrightText: layer.copyrightText || '',
      defaultSymbol: JSON.stringify(layer.defaultSymbol || {}),
      drawingInfo: JSON.stringify(layer.drawingInfo || {}),
      relationships: JSON.stringify(layer.relationships || []),
      capabilities: layer.capabilities || '',
      maxRecordCount: layer.maxRecordCount || 0,
      canModifyLayer: layer.canModifyLayer || false,
      supportsStatistics: layer.supportsStatistics || false,
      supportsAdvancedQueries: layer.supportsAdvancedQueries || false,
      hasAttachments: layer.hasAttachments || false,
      htmlPopupType: layer.htmlPopupType || '',
      hasM: layer.hasM || false,
      hasZ: layer.hasZ || false,
      allowGeometryUpdates: layer.allowGeometryUpdates || false,
      hasStaticData: layer.hasStaticData || false,
      timeInfo: JSON.stringify(layer.timeInfo || {}),
      extent: JSON.stringify(layer.extent || {}),
      spatialReference: JSON.stringify(layer.spatialReference || {}),
      definitionExpression: layer.definitionExpression || '',
      typeIdField: layer.typeIdField || '',
      fields: JSON.stringify(layer.fields || []),
      indexes: JSON.stringify(layer.indexes || []),
      types: JSON.stringify(layer.types || []),
      templates: JSON.stringify(layer.templates || []),
      supportedQueryFormats: layer.supportedQueryFormats || '',
      hasLabels: layer.hasLabels || false,
      canScaleSymbols: layer.canScaleSymbols || false,
    }));
  },
});
