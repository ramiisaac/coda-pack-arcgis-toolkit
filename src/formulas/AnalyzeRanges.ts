import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers/arcgis';
import { RangeResult, RangeResult_Schema } from '../schemas/RangeResult_Schema';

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

async function analyzeRanges(
  [tableName, valueField, numberOfRanges, whereClause]: [string, string, number, string | undefined],
  context: coda.ExecutionContext,
): Promise<RangeResult[]> {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    const queryParams = buildQueryParams({
      f: 'json',
      where: whereClause || '1=1',
      outStatistics: `[{"statisticType":"min","onStatisticField":"${valueField}","outStatisticFieldName":"min_${valueField}"},{"statisticType":"max","onStatisticField":"${valueField}","outStatisticFieldName":"max_${valueField}"},{"statisticType":"count","onStatisticField":"${valueField}","outStatisticFieldName":"total_count"}]`,
      returnGeometry: false,
    });

    const statsResponse = await context.fetcher.fetch({
      method: 'GET',
      url: coda.withQueryParams(url, queryParams as any),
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
      const where = `${valueField} >= ${rangeStart} AND ${valueField} < ${rangeEnd}`;
      const countQueryParams = buildQueryParams({
        f: 'json',
        where: where,
        returnCountOnly: true,
        returnGeometry: false,
      });

      const countResponse = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, countQueryParams as any),
      });

      const countData = countResponse.body as { count: number };
      const count = countData.count;
      const rangeLabel = `${rangeStart.toFixed(2)} - ${rangeEnd.toFixed(2)}`;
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
}

export const AnalyzeRanges = coda.makeFormula({
  name: 'AnalyzeRanges',
  description: 'Analyzes a numeric field by grouping values into ranges.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'tableName',
      description: 'Name of the table to query.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'valueField',
      description: 'Name of the numeric field to analyze.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'numberOfRanges',
      description: 'Number of ranges to create.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'whereClause',
      description: 'Optional SQL WHERE clause to filter records.',
      required: false,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: RangeResult_Schema,
  execute: async function (params, context) {
    return analyzeRanges(params, context);
  },
});
