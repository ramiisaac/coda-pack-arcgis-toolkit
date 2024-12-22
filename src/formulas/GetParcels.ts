import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers/arcgis';
import { ParcelCardSchema } from '../schemas/ParcelCardSchema';

export const GetParcels = coda.makeFormula({
  name: 'GetParcels',
  description: 'Retrieves multiple parcels based on search criteria.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'searchQuery',
      description: 'Search query to filter parcels.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: ParcelCardSchema,
  execute: async ([searchQuery], context) => {
    try {
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: 'https://arcgis.com/sharing/rest/search',
        params: {
          f: 'json',
          q: searchQuery,
          type: 'Feature Service',
        },
      });

      const data = response.body;
      const results = data.results || [];

      return results.map(item => ({
        name: item.title || '',
        description: item.description || '',
        address: item.address || '',
        value: item.value || 0,
        acres: item.acres || 0,
        zoning: item.zoning || '',
        saleDate: item.saleDate || '',
        url: `https://arcgis.com/apps/webappviewer/index.html?id=${item.id}`,
      }));
    } catch (error) {
      return handleArcGISError(error);
    }
  },
});
