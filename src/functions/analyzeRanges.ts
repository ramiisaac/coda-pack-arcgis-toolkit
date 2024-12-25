import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers/arcgis';
import { RangeResult, RangeResult_Schema } from '../schemas/RangeResult_Schema';
import { StatsResponse } from '../formulas/AnalyzeRanges';

export async function analyzeRanges(
  [tableName, valueField, numberOfRanges, whereClause]: [string, string, number, string | undefined],
  context: coda.ExecutionContext): Promise<RangeResult[]> {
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

      const countData = countResponse.body as { count: number; };
      const count = countData.count;
      const rangeLabel = `${rangeStart.toFixed(2)} - ${rangeEnd.toFixed(2)}`;
      const percentage = totalCount > 0 ? (count / totalCount) : 0;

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
