import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

interface NearestFeature {
  OBJECTID: number;
  DISTANCE: number;
  ATTRIBUTES: string;
}

interface FeatureAttributes {
  OBJECTID: number;
  [key: string]: unknown;
}

interface Feature {
  attributes: FeatureAttributes;
  distance?: number;
}

interface FeatureResponse {
  features?: Feature[];
  error?: {
    code: number;
    message: string;
  };
}

interface Point {
  x: number;
  y: number;
  spatialReference: {
    wkid: number;
  };
}

export const FindNearest = coda.makeFormula({
  name: 'FindNearest',
  description: 'Finds the nearest features to a given point.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Table Name',
      description: 'Name of the table to query.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'Latitude',
      description: 'Latitude of the point (-90 to 90).',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'Longitude',
      description: 'Longitude of the point (-180 to 180).',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'Number of Results',
      description: 'Number of nearest features to return (1-100).',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        OBJECTID: { type: coda.ValueType.Number },
        DISTANCE: { type: coda.ValueType.Number },
        ATTRIBUTES: { type: coda.ValueType.String },
      },
      displayProperty: 'OBJECTID',
    }),
  }),
  execute: async function (
    [tableName, latitude, longitude, numberOfResults]: [string, number, number, number],
    context: coda.ExecutionContext,
  ): Promise<NearestFeature[]> {
    try {
      // Validate input parameters
      if (latitude < -90 || latitude > 90) {
        throw new coda.UserVisibleError('Latitude must be between -90 and 90 degrees.');
      }
      if (longitude < -180 || longitude > 180) {
        throw new coda.UserVisibleError('Longitude must be between -180 and 180 degrees.');
      }
      if (numberOfResults < 1 || numberOfResults > 100) {
        throw new coda.UserVisibleError('Number of results must be between 1 and 100.');
      }

      const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
      const point: Point = {
        x: longitude,
        y: latitude,
        spatialReference: { wkid: 4326 }, // WGS84
      };

      const params: Record<string, unknown> = {
        f: 'json',
        geometry: point,
        geometryType: 'esriGeometryPoint',
        spatialRel: 'esriSpatialRelIntersects',
        outFields: '*',
        returnGeometry: false,
        orderByFields: 'distance ASC',
        resultRecordCount: numberOfResults,
        distance: 100000, // 100km default search radius
        units: 'esriSRUnit_Meter',
      };

      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });

      const data = response.body as FeatureResponse;
      
      if (data.error) {
        throw new coda.UserVisibleError(`ArcGIS Error: ${data.error.message}`);
      }

      if (!data.features || data.features.length === 0) {
        throw new coda.UserVisibleError('No features found near the specified point.');
      }

      return data.features.map((feature) => ({
        OBJECTID: feature.attributes.OBJECTID,
        DISTANCE: Number((feature.distance ?? 0).toFixed(2)),
        ATTRIBUTES: JSON.stringify(feature.attributes),
      }));
    } catch (error) {
      return handleArcGISError(error);
    }
  },
}); 