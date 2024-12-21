import { handleArcGISError } from "../helpers";

import * as coda from '@codahq/packs-sdk';
import { formatDate } from '../helpers';

interface ParcelAttributes {
  PARCEL_ID: string;
  ADDRESS: string;
  VALUE: number;
  ACRES: number;
  ZONING: string;
  SALE_DATE: string;
  GEOMETRY: unknown;
}

interface FeatureResponse {
  features: Array<{
    attributes: ParcelAttributes;
  }>;
}

// Schema for the parcel card
const ParcelSchema = coda.makeObjectSchema({
  properties: {
    name: { type: coda.ValueType.String },
    description: { type: coda.ValueType.String },
    address: { type: coda.ValueType.String },
    value: { type: coda.ValueType.Number },
    acres: { type: coda.ValueType.Number },
    zoning: { type: coda.ValueType.String },
    saleDate: { type: coda.ValueType.String },
    url: { 
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.Url,
    },
  },
  displayProperty: "name",
  titleProperty: "name",
  snippetProperty: "description",
  subtitleProperties: ["address", "value"],
  linkProperty: "url",
});

export const ParcelCard = coda.makeFormula({
  name: 'Parcel',
  description: 'Displays detailed information about a parcel.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'parcelId',
      description: 'The unique identifier of the parcel',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: ParcelSchema,
  execute: async function ([parcelId], context) {
    try {
      const url = 'https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query';
      const params = {
        f: 'json',
        where: `OBJECTID=${parcelId}`,
        outFields: '*',
        returnGeometry: false,
      };
      const queryParams = coda.withQueryParams(url, params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: queryParams,
      });

      const data = response.body as FeatureResponse;
      if (!data.features || data.features.length === 0) {
        throw new coda.UserVisibleError('No parcel found with the provided ID.');
      }

      const attributes = data.features[0].attributes;
      const formattedValue = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(attributes.VALUE);

      return {
        name: `Parcel ${attributes.PARCEL_ID}`,
        description: [
          `**Value:** ${formattedValue}`,
          `**Acres:** ${attributes.ACRES.toFixed(2)}`,
          `**Zoning:** ${attributes.ZONING || 'N/A'}`,
          `**Sale Date:** ${formatDate(attributes.SALE_DATE) || 'N/A'}`,
        ].filter(Boolean).join('\n'),
        address: attributes.ADDRESS,
        value: attributes.VALUE,
        acres: attributes.ACRES,
        zoning: attributes.ZONING || 'N/A',
        saleDate: formatDate(attributes.SALE_DATE) || 'N/A',
        url: `https://arcgis.com/apps/webappviewer/index.html?id=parcels&objectid=${parcelId}`,
      };
    } catch (error) {
      return handleArcGISError(error);
    }
  },
}); // ParcelCard