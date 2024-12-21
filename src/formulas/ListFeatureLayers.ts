import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers';

interface FeatureLayer {
  LAYER_ID: number;
  LAYER_NAME: string;
  DESCRIPTION: string;
  GEOMETRY_TYPE: string;
  HAS_Z: boolean;
  HAS_M: boolean;
}

interface ArcGISLayer {
  id: number;
  name: string;
  description?: string;
  geometryType?: string;
  hasZ?: boolean;
  hasM?: boolean;
}

interface ArcGISLayerResponse {
  layers?: ArcGISLayer[];
  error?: {
    code: number;
    message: string;
  };
}

export const ListFeatureLayers = coda.makeFormula({
  name: 'ListFeatureLayers',
  description: 'Lists all feature layers in an ArcGIS service.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Service Name',
      description: 'Name of the ArcGIS service.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        LAYER_ID: { type: coda.ValueType.Number },
        LAYER_NAME: { type: coda.ValueType.String },
        DESCRIPTION: { type: coda.ValueType.String },
        GEOMETRY_TYPE: { type: coda.ValueType.String },
        HAS_Z: { type: coda.ValueType.Boolean },
        HAS_M: { type: coda.ValueType.Boolean },
      },
      displayProperty: 'LAYER_NAME',
    }),
  }),
  execute: async function (
    [serviceName]: [string],
    context: coda.ExecutionContext
  ): Promise<FeatureLayer[]> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer?f=json`;
      const response = await context.fetcher.fetch({
        method: 'GET',
        url,
      });

      const data = response.body as ArcGISLayerResponse;
      
      if (data.error) {
        throw new coda.UserVisibleError(`ArcGIS Error: ${data.error.message}`);
      }

      if (!data.layers || !Array.isArray(data.layers)) {
        throw new coda.UserVisibleError('No layers found or invalid response from ArcGIS service.');
      }

      return data.layers.map((layer: ArcGISLayer) => ({
        LAYER_ID: layer.id,
        LAYER_NAME: layer.name,
        DESCRIPTION: layer.description || '',
        GEOMETRY_TYPE: layer.geometryType || '',
        HAS_Z: layer.hasZ || false,
        HAS_M: layer.hasM || false,
      }));
    } catch (error) {
      return handleArcGISError(error);
    }
  },
}); 