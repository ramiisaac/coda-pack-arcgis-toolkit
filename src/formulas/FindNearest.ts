import * as coda from '@codahq/packs-sdk';
import { formatDate, handleArcGISError } from '../helpers/arcgis';
import { QueryParameters } from '../types/common';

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

// Add type guard with proper formatting
function isDateValue(value: unknown): value is string | number | Date {
  return typeof value === 'string' || typeof value === 'number' || value instanceof Date;
}

export const FindNearest = coda.makeFormula({
  name: 'FindNearest',
  description: 'Finds the nearest parcel to a given location.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'latitude',
      description: 'Latitude of the location.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'longitude',
      description: 'Longitude of the location.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeObjectSchema({
    properties: {
      PARCEL_ID: { type: coda.ValueType.String },
      ADDRESS: { type: coda.ValueType.String },
      OWNER: { type: coda.ValueType.String },
      VALUE: { type: coda.ValueType.Number },
      ACRES: { type: coda.ValueType.Number },
      ZONING: { type: coda.ValueType.String },
      SALE_DATE: { type: coda.ValueType.String },
      URL: { type: coda.ValueType.String },
    },
  }),
  execute: async function ([latitude, longitude], context) {
    try {
      const url = 'https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query';
      const params: QueryParameters = {
        f: 'json',
        geometry: `${longitude},${latitude}`,
        geometryType: 'esriGeometryPoint',
        spatialRel: 'esriSpatialRelIntersects',
        outFields: ['*'],
        returnGeometry: false,
      };

      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, params),
      });
      const data = response.body as FeatureResponse;
      handleArcGISError(data);

      if (!data.features || data.features.length === 0) {
        throw new coda.UserVisibleError('No parcel found near the specified coordinates.');
      }

      const feature = data.features[0];
      const attributes = feature.attributes;
      const parcelId = attributes.OBJECTID;

      return {
        PARCEL_ID: attributes.PARCEL_ID,
        ADDRESS: attributes.ADDRESS,
        OWNER: attributes.OWNER_NAME,
        VALUE: attributes.VALUE,
        ACRES: attributes.ACRES,
        ZONING: attributes.ZONING,
        SALE_DATE: isDateValue(attributes.SALE_DATE) ? formatDate(attributes.SALE_DATE) : 'N/A',
        URL: `https://arcgis.com/apps/webappviewer/index.html?id=parcel&objectid=${parcelId}`,
      };
    } catch (error) {
      handleArcGISError(error);
    }
  },
});
