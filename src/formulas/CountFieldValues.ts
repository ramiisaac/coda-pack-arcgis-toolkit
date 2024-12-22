import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers/arcgis';
import { makeStringParameter } from '../helpers/formula';
import { QueryParameters } from '../types/common';

interface FeatureResponse {
  features?: Array<{
    attributes: Record<string, string | number>;
  }>;
}

export const CountFieldValues = coda.makeFormula({
  name: 'CountFieldValues',
  description: 'Counts the number of unique values for a specified field.',
  parameters: [
    makeStringParameter('TableName', 'The name of the table to count unique values for.'),
    makeStringParameter('FieldName', 'The name of the field to count unique values for.'),
  ],
  schema: coda.makeObjectSchema({
    properties: {
      FIELD_VALUE: { type: coda.ValueType.String },
      COUNT: { type: coda.ValueType.Number },
    },
    items: coda.makeObjectSchema({
      properties: {
        FIELD_VALUE: { type: coda.ValueType.String },
        COUNT: { type: coda.ValueType.Number },
      },
    }),
  }),
  resultType: coda.ValueType.Object,
  execute: async function ([tableName, fieldName], context) {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
      const params: QueryParameters = {
        f: 'json',
        returnGeometry: false,
        where: '1=1',
        outFields: [fieldName ?? ''],
        orderByFields: [fieldName ?? ''],
        groupByFieldsForStatistics: fieldName ?? '',
        statistics: `COUNT(${fieldName}) as count_${fieldName}`,
      };
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, params),
      });
      const responseBody = response.body as FeatureResponse;
      const statistics = responseBody.features || [];

      if (!statistics.length) {
        throw new coda.UserVisibleError('No values found for the specified field.');
      }
      return statistics.map(stat => ({
        FIELD_VALUE: String(stat.attributes[fieldName as keyof typeof stat.attributes] ?? ''),
        COUNT: Number(stat.attributes[`count_${fieldName}`] ?? 0),
      }));
    } catch (error) {
      handleArcGISError(error);
      throw error; // Re-throw the error after handling it.
    }
  },
});
