import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

export const LookupParcelByAPN = coda.makeFormula({
  name: 'LookupParcelByAPN',
  description: 'Looks up a parcel by its Assessor Parcel Number (APN).',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'APN',
      description: 'Assessor Parcel Number.',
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
    },
  }),
  execute: async function ([apn], context) {
    try {
      const url = 'https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query';
      const params = {
        f: 'json',
        where: `APN='${apn}'`,
        outFields: '*',
        returnGeometry: false,
      };
      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });
      const features = response.body.features || [];
      if (features.length === 0) {
        throw new coda.UserVisibleError('No parcel found with the provided APN.');
      }
      const attributes = features[0].attributes;
      return {
        PARCEL_ID: attributes.PARCEL_ID,
        ADDRESS: attributes.ADDRESS,
        OWNER: attributes.OWNER_NAME,
        VALUE: attributes.VALUE,
        ACRES: attributes.ACRES,
        ZONING: attributes.ZONING,
      };
    } catch (error) {
      handleArcGISError(error);
    }
  },
});

export const LookupParcelByAddress = coda.makeFormula({
  name: 'LookupParcelByAddress',
  description: 'Looks up a parcel by its address.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Address',
      description: 'Street address of the parcel.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeObjectSchema({
    properties: {
      PARCEL_ID: { type: coda.ValueType.String },
      APN: { type: coda.ValueType.String },
      OWNER: { type: coda.ValueType.String },
      VALUE: { type: coda.ValueType.Number },
      ACRES: { type: coda.ValueType.Number },
      ZONING: { type: coda.ValueType.String },
    },
  }),
  execute: async function ([address], context) {
    try {
      const url = 'https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query';
      const params = {
        f: 'json',
        where: `ADDRESS='${address}'`,
        outFields: '*',
        returnGeometry: false,
      };
      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });
      const features = response.body.features || [];
      if (features.length === 0) {
        throw new coda.UserVisibleError('No parcel found with the provided address.');
      }
      const attributes = features[0].attributes;
      return {
        PARCEL_ID: attributes.PARCEL_ID,
        APN: attributes.APN,
        OWNER: attributes.OWNER_NAME,
        VALUE: attributes.VALUE,
        ACRES: attributes.ACRES,
        ZONING: attributes.ZONING,
      };
    } catch (error) {
      handleArcGISError(error);
    }
  },
});

export const LookupParcelByOwner = coda.makeFormula({
  name: 'LookupParcelByOwner',
  description: 'Looks up parcels by owner name.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Owner Name',
      description: 'Name of the property owner.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        PARCEL_ID: { type: coda.ValueType.String },
        APN: { type: coda.ValueType.String },
        ADDRESS: { type: coda.ValueType.String },
        VALUE: { type: coda.ValueType.Number },
        ACRES: { type: coda.ValueType.Number },
        ZONING: { type: coda.ValueType.String },
      },
      displayProperty: 'PARCEL_ID',
    }),
  }),
  execute: async function ([ownerName], context) {
    try {
      const url = 'https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query';
      const params = {
        f: 'json',
        where: `OWNER_NAME LIKE '%${ownerName}%'`,
        outFields: '*',
        returnGeometry: false,
      };
      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });
      const features = response.body.features || [];
      if (features.length === 0) {
        throw new coda.UserVisibleError('No parcels found for the provided owner name.');
      }
      return features.map((feature: any) => ({
        PARCEL_ID: feature.attributes.PARCEL_ID,
        APN: feature.attributes.APN,
        ADDRESS: feature.attributes.ADDRESS,
        VALUE: feature.attributes.VALUE,
        ACRES: feature.attributes.ACRES,
        ZONING: feature.attributes.ZONING,
      }));
    } catch (error) {
      handleArcGISError(error);
    }
  },
}); 