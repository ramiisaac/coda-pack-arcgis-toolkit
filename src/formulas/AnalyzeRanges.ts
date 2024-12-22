import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers/arcgis';
import { makeParameter } from '../helpers/formula';
import { RangeResult, RangeResultSchema } from '../schemas/RangeResultSchema';
import { QueryParameters } from '../types/common';

/**
 * Analyzes a numeric field by grouping values into ranges.
 * @param tableName - Name of the table to query.
 * @param valueField - Name of the numeric field to analyze.
 * @param numberOfRanges - Number of ranges to create.
 * @param whereClause - Optional SQL WHERE clause to filter records.
 * @returns An array of objects with range, count, and percentage properties.
 */
interface StatsResponse {
  features: Array<{
    attributes: Record<string, number>;
  }>;
}

export const AnalyzeRanges = coda.makeFormula({
  name: 'AnalyzeRanges',
  description: 'Analyzes a numeric field by grouping values into ranges.',
  parameters: [
    makeParameter('tableName', 'Name of the table to query', coda.ParameterType.String),
    makeParameter('valueField', 'Name of the numeric field to analyze', coda.ParameterType.String),
    makeParameter('numberOfRanges', 'Number of ranges to create', coda.ParameterType.Number),
    makeParameter('whereClause', 'Optional SQL WHERE clause to filter records', coda.ParameterType.String, true),
  ],
  resultType: coda.ValueType.Array,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: RangeResultSchema,
  }),
  execute: async function ([tableName, valueField, numberOfRanges, whereClause], context): Promise<RangeResult[]> {
    try {
      const statsUrl = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0`;
      const statsParams: QueryParameters = {
        f: 'json',
        outStatistics: `[{"statisticType":"min","onStatisticField":"${valueField}","outStatisticFieldName":"min_${valueField}"},{"statisticType":"max","onStatisticField":"${valueField}","outStatisticFieldName":"max_${valueField}"},{"statisticType":"count","onStatisticField":"${valueField}","outStatisticFieldName":"total_count"}]`,
        where: whereClause || '1=1',
      };
      const statsQuery = buildQueryParams(statsParams);

      const statsResponse = await context.fetcher.fetch({
        method: 'GET',
        url: `${statsUrl}/query?${statsQuery}`,
      });

      const statsData = statsResponse.body as StatsResponse;

      if (!statsData.features || statsData.features.length === 0) {
        throw new coda.UserVisibleError('No data found in the specified table.');
      }

      const min = statsData.features[0].attributes[`min_${valueField}`];
      const max = statsData.features[0].attributes[`max_${valueField}`];
      const totalCount = statsData.features[0].attributes.total_count;
      const rangeSize = (max - min) / numberOfRanges;
      const results: RangeResult[] = [];

      for (let i = 0; i < numberOfRanges; i++) {
        const rangeStart = min + rangeSize * i;
        const rangeEnd = min + rangeSize * (i + 1);
        const rangeLabel = `${rangeStart.toFixed(2)} - ${rangeEnd.toFixed(2)}`;

        const countParams: QueryParameters = {
          f: 'json',
          where: `${valueField} >= ${rangeStart} AND ${valueField} < ${rangeEnd} ${whereClause ? `AND ${whereClause}` : ''}`,
          returnCountOnly: true,
        };
        const countQuery = buildQueryParams(countParams);

        const countResponse = await context.fetcher.fetch({
          method: 'GET',
          url: `${statsUrl}/query?${countQuery}`,
        });

        const countData = countResponse.body as { count: number };
        const count = countData.count;
        const percentage = totalCount > 0 ? (count / totalCount) * 100 : 0;

        results.push({
          rangeLabel: rangeLabel,
          count: count,
          percentage: Number(percentage.toFixed(2)),
        });
      }

      return results;
    } catch (error) {
      throw handleArcGISError(error);
    }
  },
});
