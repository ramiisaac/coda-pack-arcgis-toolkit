import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers/arcgis';
import { QueryParameters } from '../types/common';

interface StatisticsResponse {
  statistics?: Array<{
    avg: number;
    min: number;
    max: number;
    total: number;
  }>;
  features?: Array<{
    attributes: {
      [key: string]: number;
    };
  }>;
}

interface GroupStatistics {
  GROUP: string;
  AVERAGE: number;
  MINIMUM: number;
  MAXIMUM: number;
  TOTAL: number;
}

interface StatisticsResult {
  AVERAGE: number;
  MINIMUM: number;
  MAXIMUM: number;
  TOTAL: number;
  GROUP_STATS?: GroupStatistics[];
}

export const CalculateStats = coda.makeFormula({
  name: 'CalculateStats',
  description: 'Calculates statistics for a field with optional filtering and grouping.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Table Name',
      description: 'Name of the table to query.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Field to Calculate',
      description: 'The field to calculate statistics for.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Where Clause',
      description: 'SQL WHERE clause to filter features.',
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Group By Field',
      description: 'The field to group by (e.g., ZONING).',
      required: false,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeObjectSchema({
    properties: {
      AVERAGE: { type: coda.ValueType.Number },
      MINIMUM: { type: coda.ValueType.Number },
      MAXIMUM: { type: coda.ValueType.Number },
      TOTAL: { type: coda.ValueType.Number },
      GROUP_STATS: {
        type: coda.ValueType.Array,
        items: coda.makeObjectSchema({
          properties: {
            GROUP: { type: coda.ValueType.String },
            AVERAGE: { type: coda.ValueType.Number },
            MINIMUM: { type: coda.ValueType.Number },
            MAXIMUM: { type: coda.ValueType.Number },
            TOTAL: { type: coda.ValueType.Number },
          },
        }),
      },
    },
  }),
  execute: async function ([tableName, fieldToCalculate, whereClause, groupByField], context) {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
      const queryParams: QueryParameters = {
        f: 'json',
        where: whereClause || '1=1',
        outFields: [fieldToCalculate],
        returnGeometry: false,
        statistics: `AVG(${fieldToCalculate}) avg, MIN(${fieldToCalculate}) min, MAX(${fieldToCalculate}) max, SUM(${fieldToCalculate}) total`,
        groupByFieldsForStatistics: groupByField,
        orderByFields: groupByField,
      };

      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });

      const data = response.body as StatisticsResponse;
      handleArcGISError(data);

      const result: any = {};
      const groupStats = data.features || [];

      if (data.statistics && data.statistics.length > 0) {
        result.AVERAGE = data.statistics[0].avg;
        result.MINIMUM = data.statistics[0].min;
        result.MAXIMUM = data.statistics[0].max;
        result.TOTAL = data.statistics[0].total;
      }

      if (groupByField && groupStats.length > 0) {
        result.GROUP_STATS = groupStats.map(group => ({
          GROUP: String(group.attributes[groupByField] ?? ''),
          AVERAGE: group.attributes.avg ?? 0,
          MINIMUM: group.attributes.min ?? 0,
          MAXIMUM: group.attributes.max ?? 0,
          TOTAL: group.attributes.total ?? 0,
        }));
      }

      return result;
    } catch (error) {
      handleArcGISError(error);
    }
  },
});
