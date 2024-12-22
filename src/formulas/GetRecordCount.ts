import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers/arcgis';
import { CountResponseSchema } from '../schemas/CountResponseSchema';
import { QueryParameters } from '../types/common';

export const GetRecordCount = coda.makeFormula({
  name: 'GetRecordCount',
  description: 'Returns the total number of records in the parcel dataset.',
  parameters: [],
  resultType: coda.ValueType.Number,
  schema: CountResponseSchema,
  execute: async function (_, context) {
    try {
      const url = 'https://sampleserver6.arcgisonline.com/arcgis/rest/services/Parcels/MapServer/0/query';
      const params: QueryParameters = {
        f: 'json',
        returnCountOnly: true,
      };
      const queryParams = buildQueryParams(params);

      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, params),
      });

      const responseBody = response.body as { count: number };
      const count = responseBody.count;
      return count || 0;
    } catch (error) {
      handleArcGISError(error);
    }
  },
});
