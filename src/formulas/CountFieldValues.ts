import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

interface FieldValueCount {
  FIELD_VALUE: string;
  COUNT: number;
}

interface FeatureResponse {
  features?: Array<{
    attributes: {
      [key: string]: string | number;
    };
  }>;
}

export const CountFieldValues = coda.makeFormula({
  name: 'CountFieldValues',
  description: 'Counts the number of occurrences of each value in a field.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Table Name',
      description: 'Name of the table to query.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Field Name',
      description: 'The field to count values for.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        FIELD_VALUE: { type: coda.ValueType.String },
        COUNT: { type: coda.ValueType.Number },
      },
      displayProperty: 'FIELD_VALUE',
    }),
  }),
  execute: async function (
    [tableName, fieldName]: [string, string],
    context: coda.ExecutionContext,
  ): Promise<FieldValueCount[]> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
      const params: Record<string, unknown> = {
        f: 'json',
        where: '1=1',
        outFields: fieldName,
        groupByFieldsForStatistics: fieldName,
        statistics: `COUNT(${fieldName}) count_${fieldName}`,
      };
      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });

      const responseBody = response.body as FeatureResponse;
      const statistics = responseBody.features || [];

      if (!statistics.length) {
        throw new coda.UserVisibleError('No values found for the specified field.');
      }

      return statistics.map((stat) => ({
        FIELD_VALUE: String(stat.attributes[fieldName] ?? ''),
        COUNT: Number(stat.attributes[`count_${fieldName}`] ?? 0),
      }));
    } catch (error) {
      handleArcGISError(error);
    }
  },
}); 