import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError, parseGeometry } from '../helpers/arcgis';
import { SpatialFeature_Schema } from '../schemas/SpatialFeature_Schema';
import { QueryParameters } from '../types/common';
interface SpatialFeature {
  OBJECTID: number;
  DISTANCE: number;
  ATTRIBUTES: Record<string, unknown>;
  GEOMETRY: any;
}

interface SpatialResponse {
  features?: Array<{
    attributes: {
      OBJECTID: number;
      [key: string]: unknown;
    };
    distance?: number;
    geometry?: any;
  }>;
}

function isDateValue(value: unknown): value is string | number | Date {
  return typeof value === 'string' || typeof value === 'number' || value instanceof Date;
}

export const SpatialQuery = coda.makeFormula({
  name: 'SpatialQuery',
  description: 'Performs a spatial query on an ArcGIS feature layer.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'layerUrl',
      description: 'URL of the ArcGIS feature layer.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'geometry',
      description: 'JSON representation of the geometry to query against.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'spatialRel',
      description: 'Spatial relationship (e.g., esriSpatialRelIntersects).',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'distance',
      description: 'Distance for the spatial relationship.',
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'units',
      description: 'Units for the distance (e.g., meters).',
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'outFields',
      description: 'Comma-separated list of fields to include in the output.',
      required: false,
    }),
  ],
  resultType: coda.ValueType.Array,
  schema: SpatialFeature_Schema,
  execute: async function (
    [layerUrl, geometry, spatialRel, distance, units, outFields]: [
      string,
      string,
      string,
      number | undefined,
      string | undefined,
      string | undefined,
    ],
    context: coda.ExecutionContext,
  ): Promise<SpatialFeature[]> {
    try {
      const parsedGeometry = parseGeometry(geometry);

      if (!parsedGeometry) {
        throw new coda.UserVisibleError('Invalid geometry JSON.');
      }

      const params: QueryParameters = {
        f: 'json',
        geometry: JSON.stringify(parsedGeometry),
        geometryType: parsedGeometry.type === 'Point' ? 'esriGeometryPoint' : 'esriGeometryPolygon',
        spatialRel: spatialRel,
        outFields: outFields?.split(',').map(f => f.trim()) || '*',
        inSR: 4326,
        outSR: 4326,
        returnGeometry: true,
      };

      if (distance) {
        params.distance = distance;
        params.units = units || 'meters';
      }

      const queryParams = buildQueryParams(params);

      const response = await context.fetcher.fetch({
        method: 'POST',
        url: `${layerUrl}/query`,
        body: queryParams,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      const responseBody = response.body as SpatialResponse;
      handleArcGISError(responseBody);

      if (!responseBody.features || responseBody.features.length === 0) {
        throw new coda.UserVisibleError('No features found within the specified distance.');
      }

      return responseBody.features.map(feature => ({
        OBJECTID: feature.attributes.OBJECTID,
        DISTANCE: feature.distance ?? 0,
        ATTRIBUTES: feature.attributes,
        GEOMETRY: parseGeometry(feature.geometry) ?? {},
      }));
    } catch (error) {
      return handleArcGISError(error);
    }
  },
});
