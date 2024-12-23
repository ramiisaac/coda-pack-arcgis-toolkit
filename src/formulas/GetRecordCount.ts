import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers/arcgis';
import { QueryParameters } from '../types/common';

async function getRecordCount(
  [layerUrl, whereClause]: [string, string | undefined],
  context: coda.ExecutionContext,
): Promise<number> {
  try {
    const params: QueryParameters = {
      f: 'json',
      where: whereClause || '1=1',
      returnCountOnly: true,
    };

    const response = await context.fetcher.fetch({
      method: 'GET',
      url: coda.withQueryParams(`${layerUrl}/query`, buildQueryParams(params)),
    });

    const responseBody = response.body as { count: number };
    return responseBody.count || 0;
  } catch (error) {
    throw handleArcGISError(error);
  }
}
export const GetRecordCount: coda.Formula = {
  name: 'GetRecordCount',
  description: 'Returns the total number of records in the specified feature layer.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'layerUrl',
      description: 'URL of the feature layer.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'whereClause',
      description: 'SQL where clause to filter features.',
      required: false,
    }),
  ],
  resultType: coda.Type.number,
  execute: async function ([layerUrl, whereClause], context) {
    return getRecordCount([layerUrl, whereClause], context);
  },
};
