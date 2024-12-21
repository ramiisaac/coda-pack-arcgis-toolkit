import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

interface CountResponse {
  count?: number;
}

export const GetRecordCount = coda.makeFormula({
  name: 'GetRecordCount',
  description: 'Gets the total number of records in a table.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Table Name',
      description: 'Name of the table to query.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Where Clause',
      description: 'Optional SQL WHERE clause to filter records.',
      required: false,
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [tableName, whereClause]: [string, string | undefined],
    context: coda.ExecutionContext,
  ): Promise<number> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
      const params: Record<string, unknown> = {
        f: 'json',
        where: whereClause || '1=1',
        returnCountOnly: true,
      };
      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });

      const responseBody = response.body as CountResponse;
      return responseBody.count ?? 0;
    } catch (error) {
      handleArcGISError(error);
    }
  },
}); 