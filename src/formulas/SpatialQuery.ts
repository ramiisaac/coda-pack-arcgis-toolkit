import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

interface SpatialFeature {
  OBJECTID: number;
  DISTANCE: number;
  ATTRIBUTES: Record<string, unknown>;
  GEOMETRY: Record<string, unknown>;
}

interface SpatialResponse {
  features?: Array<{
    attributes: {
      OBJECTID: number;
      [key: string]: unknown;
    };
    distance?: number;
    geometry?: Record<string, unknown>;
  }>;
}

export const SpatialQuery = coda.makeFormula({
  name: 'SpatialQuery',
  description: 'Performs a spatial query to find features within a specified distance of a point.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Service Name',
      description: 'Name of the ArcGIS service.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'Latitude',
      description: 'Latitude of the point.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'Longitude',
      description: 'Longitude of the point.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'Distance',
      description: 'Distance in miles to search.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Fields',
      description: 'Comma-separated list of fields to return.',
      required: false,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema(
    coda.makeObjectSchema({
      properties: {
        OBJECTID: { type: coda.ValueType.Number },
        DISTANCE: { type: coda.ValueType.Number },
        ATTRIBUTES: { 
          type: coda.ValueType.Object,
          properties: {},
          allowAdditionalProperties: true,
        },
        GEOMETRY: { 
          type: coda.ValueType.Object,
          properties: {},
          allowAdditionalProperties: true,
        },
      },
    })
  ),
  execute: async function (
    [serviceName, latitude, longitude, distance, fields]: [string, number, number, number, string | undefined],
    context: coda.ExecutionContext,
  ): Promise<SpatialFeature[]> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer/0/query`;
      const params: Record<string, unknown> = {
        f: 'json',
        geometry: {
          x: longitude,
          y: latitude,
          spatialReference: { wkid: 4326 },
        },
        geometryType: 'esriGeometryPoint',
        spatialRel: 'esriSpatialRelIntersects',
        distance: distance,
        units: 'esriSRUnit_StatuteMile',
        outFields: fields || '*',
        returnGeometry: true,
        returnDistance: true,
      };
      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });

      const responseBody = response.body as SpatialResponse;
      const features = responseBody.features || [];

      if (!features.length) {
        throw new coda.UserVisibleError('No features found within the specified distance.');
      }

      return features.map((feature) => ({
        OBJECTID: feature.attributes.OBJECTID,
        DISTANCE: feature.distance ?? 0,
        ATTRIBUTES: feature.attributes,
        GEOMETRY: feature.geometry ?? {},
      }));
    } catch (error) {
      handleArcGISError(error);
    }
  },
});