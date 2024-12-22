import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers/arcgis';
import { QueryParameters } from '../types/common';

// Add missing interfaces
interface LookupFeature {
  attributes: {
    PARCEL_ID: string;
    APN: string;
    ADDRESS: string;
    OWNER_NAME: string;
    VALUE: number;
    ACRES: number;
    ZONING: string;
  };
}

interface LookupResponse {
  features: LookupFeature[];
}

declare const console: { log: (message: string) => void; error: (message: string) => void };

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
      const params: QueryParameters = {
        f: 'json',
        where: `APN='${apn}'`,
        outFields: ['*'],
        returnGeometry: false,
      };
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, params),
      });
      const features = (response.body as LookupResponse).features || [];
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
        outFields: ['*'],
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
        outFields: ['*'],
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
      return features.map((feature: LookupFeature) => ({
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

export const GetParcel = coda.makeFormula({
  name: 'GetParcel',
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
      'Parcel ID': { type: coda.ValueType.String },
      APN: { type: coda.ValueType.String },
      'Owner Name': { type: coda.ValueType.String },
      Value: { type: coda.ValueType.Number },
      Acres: { type: coda.ValueType.Number },
      Zoning: { type: coda.ValueType.String },
    },
  }),
  execute: async function (args, context) {
    try {
      const url = 'https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query';
      const params: QueryParameters = {
        f: 'json',
        where: `APN='${args[0]}'`,
        outFields: ['*'],
        returnGeometry: false,
      };
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, params),
      });
      const data = response.body as { features: any[] };
      if (data.features && data.features.length > 0) {
        const feature = data.features[0];
        const attributes = feature.attributes as {
          PARCEL_ID: string;
          APN: string;
          OWNER_NAME: string;
          VALUE: number;
          ACRES: number;
          ZONING: string;
        };
        const parcelId = attributes.PARCEL_ID;
        const apn = attributes.APN;
        const ownerName = attributes.OWNER_NAME;
        const value = attributes.VALUE;
        const acres = attributes.ACRES;
        const zoning = attributes.ZONING;
        return {
          'Parcel ID': parcelId,
          APN: apn,
          'Owner Name': ownerName,
          Value: value,
          Acres: acres,
          Zoning: zoning,
        };
      } else {
        return null;
      }
    } catch (error) {
      console.error(String(error));
      throw error;
    }
  },
});

export const GetParcels = coda.makeFormula({
  name: 'GetParcels',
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
        'Parcel ID': { type: coda.ValueType.String },
        APN: { type: coda.ValueType.String },
        'Owner Name': { type: coda.ValueType.String },
        Value: { type: coda.ValueType.Number },
        Acres: { type: coda.ValueType.Number },
        Zoning: { type: coda.ValueType.String },
      },
      displayProperty: 'PARCEL_ID',
    }),
  }),
  execute: async function (args, context) {
    try {
      const url = 'https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query';
      const params: QueryParameters = {
        f: 'json',
        where: `OWNER_NAME LIKE '%${args[0]}%'`,
        outFields: ['*'],
        returnGeometry: false,
      };
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, params),
      });
      const data = response.body as { features: any[] };
      if (data.features && data.features.length > 0) {
        return data.features.map(feature => {
          const attributes = feature.attributes as {
            PARCEL_ID: string;
            APN: string;
            OWNER_NAME: string;
            VALUE: number;
            ACRES: number;
            ZONING: string;
          };
          return {
            'Parcel ID': attributes.PARCEL_ID,
            APN: attributes.APN,
            'Owner Name': attributes.OWNER_NAME,
            Value: attributes.VALUE,
            Acres: attributes.ACRES,
            Zoning: attributes.ZONING,
          };
        });
      } else {
        return [];
      }
    } catch (error) {
      console.error(String(error));
      throw error;
    }
  },
});
