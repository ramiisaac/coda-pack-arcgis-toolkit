import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers/arcgis';
import { ParcelCard_Schema } from '../schemas/ParcelCard_Schema';

export const GetParcel = coda.makeFormula({
  name: 'GetParcel',
  description: 'Retrieves a parcel by its ID.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'parcelId',
      description: 'The ID of the parcel to retrieve.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: ParcelCard_Schema,
  execute: async ([parcelId], context) => {
    try {
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: `https://arcgis.com/sharing/rest/content/items/${parcelId}`,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = response.body;
      return {
        name: data.title || '',
        description: data.description || '',
        address: data.address || '',
        value: data.value || 0,
        acres: data.acres || 0,
        zoning: data.zoning || '',
        saleDate: data.saleDate || '',
        url: `https://arcgis.com/apps/webappviewer/index.html?id=${parcelId}`,
      };
    } catch (error) {
      return handleArcGISError(error);
    }
  },
});
