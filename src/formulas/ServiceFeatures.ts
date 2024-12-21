import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, fetchAllPages, handleArcGISError } from '../helpers';

interface ServiceFeature {
  OBJECTID: number;
  ATTRIBUTES: Record<string, unknown>;
  GEOMETRY: {
    x?: number;
    y?: number;
    rings?: number[][][];
    paths?: number[][][];
    points?: number[][];
    spatialReference?: {
      wkid: number;
      latestWkid?: number;
    };
  };
}

interface ArcGISFeature {
  attributes: {
    OBJECTID: number;
    [key: string]: unknown;
  };
  geometry?: {
    x?: number;
    y?: number;
    rings?: number[][][];
    paths?: number[][][];
    points?: number[][];
    spatialReference?: {
      wkid: number;
      latestWkid?: number;
    };
  };
}

export const ServiceFeatures = coda.makeFormula({
  name: 'ServiceFeatures',
  description: 'Lists features from a specific ArcGIS service with detailed attributes.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Service Name',
      description: 'Name of the ArcGIS service.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Layer Name',
      description: 'Name of the layer within the service.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Fields',
      description: 'Comma-separated list of fields to return.',
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Where Clause',
      description: 'SQL WHERE clause to filter features.',
      required: false,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema(
    coda.makeObjectSchema({
      properties: {
        OBJECTID: { type: coda.ValueType.Number },
        ATTRIBUTES: { 
          type: coda.ValueType.Object,
          properties: {},
          allowAdditionalProperties: true,
        },
        GEOMETRY: {
          type: coda.ValueType.Object,
          properties: {
            x: { type: coda.ValueType.Number, optional: true },
            y: { type: coda.ValueType.Number, optional: true },
            rings: {
              type: coda.ValueType.Array,
              items: {
                type: coda.ValueType.Array,
                items: {
                  type: coda.ValueType.Array,
                  items: { type: coda.ValueType.Number },
                },
              },
              optional: true,
            },
            paths: {
              type: coda.ValueType.Array,
              items: {
                type: coda.ValueType.Array,
                items: {
                  type: coda.ValueType.Array,
                  items: { type: coda.ValueType.Number },
                },
              },
              optional: true,
            },
            points: {
              type: coda.ValueType.Array,
              items: {
                type: coda.ValueType.Array,
                items: { type: coda.ValueType.Number },
              },
              optional: true,
            },
            spatialReference: {
              type: coda.ValueType.Object,
              properties: {
                wkid: { type: coda.ValueType.Number },
                latestWkid: { type: coda.ValueType.Number, optional: true },
              },
              optional: true,
            },
          },
        },
      },
      displayProperty: 'OBJECTID',
    })
  ),
  execute: async function (
    [serviceName, layerName, fields, whereClause]: [string, string, string | undefined, string | undefined],
    context: coda.ExecutionContext
  ): Promise<ServiceFeature[]> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/${layerName}/FeatureServer/0/query`;
      const params = {
        f: 'json',
        where: whereClause || '1=1',
        outFields: fields || '*',
        returnGeometry: true,
      };

      const queryParams = buildQueryParams(params);
      const features = await fetchAllPages(context, url, queryParams, 1000);

      if (!Array.isArray(features)) {
        throw new coda.UserVisibleError('Invalid response from ArcGIS service.');
      }

      return features.map((feature) => ({
        OBJECTID: (feature as ArcGISFeature).attributes.OBJECTID,
        ATTRIBUTES: (feature as ArcGISFeature).attributes,
        GEOMETRY: (feature as ArcGISFeature).geometry || {},
      }));
    } catch (error) {
      return handleArcGISError(error);
    }
  },
}); 