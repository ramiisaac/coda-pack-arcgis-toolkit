import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

interface FieldValue {
  VALUE: string;
  COUNT: number;
}

interface FeatureResponse {
  features?: Array<{
    attributes: {
      [key: string]: string | number | null;
    };
  }>;
}

export const GetFieldValues = coda.makeFormula({
  name: 'GetFieldValues',
  description: 'Gets unique values from a field in a table.',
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
      description: 'The field to get unique values from.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Where Clause',
      description: 'Optional SQL WHERE clause to filter records.',
      required: false,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        VALUE: { type: coda.ValueType.String },
        COUNT: { type: coda.ValueType.Number },
      },
      displayProperty: 'VALUE',
    }),
  }),
  execute: async function (
    [tableName, fieldName, whereClause]: [string, string, string | undefined],
    context: coda.ExecutionContext,
  ): Promise<FieldValue[]> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
      const params: Record<string, unknown> = {
        f: 'json',
        where: whereClause || '1=1',
        outFields: fieldName,
        returnGeometry: false,
        returnDistinctValues: true,
        orderByFields: fieldName,
      };
      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });

      const responseBody = response.body as FeatureResponse;
      const features = responseBody.features || [];

      if (!features.length) {
        throw new coda.UserVisibleError('No values found for the specified field.');
      }

      // Count occurrences of each unique value
      const valueCounts = new Map<string, number>();
      features.forEach((feature) => {
        const value = String(feature.attributes[fieldName] ?? '');
        valueCounts.set(value, (valueCounts.get(value) || 0) + 1);
      });

      // Convert to array of objects
      return Array.from(valueCounts.entries()).map(([value, count]) => ({
        VALUE: value,
        COUNT: count,
      }));
    } catch (error) {
      handleArcGISError(error);
    }
  },
}); 