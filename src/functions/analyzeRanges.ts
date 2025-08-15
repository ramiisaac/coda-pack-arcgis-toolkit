import * as coda from "@codahq/packs-sdk";
import {buildQueryParams, handleArcGISError} from "../helpers/arcgis";
import {RangeResult} from "../schemas/RangeResult_Schema";
import {StatsResponse} from "../types/schemas";

export async function analyzeRanges(
  [tableName, valueField, numberOfRanges, whereClause]: [
    string,
    string,
    number,
    string | undefined,
  ],
  context: coda.ExecutionContext,
): Promise<RangeResult[]> {
  try {
    let url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    let queryParams = buildQueryParams({
      f: "json",
      where: whereClause || "1=1",
      outStatistics: `[{"statisticType":"min","onStatisticField":"${valueField}","outStatisticFieldName":"min_${valueField}"},{"statisticType":"max","onStatisticField":"${valueField}","outStatisticFieldName":"max_${valueField}"},{"statisticType":"count","onStatisticField":"${valueField}","outStatisticFieldName":"total_count"}]`,
      returnGeometry: false,
    });

    let statsResponse = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, queryParams as any),
    });

    let statsData = statsResponse.body as StatsResponse;

    if (!statsData.features || statsData.features.length === 0) {
      throw new coda.UserVisibleError("No data found in the specified table.");
    }

    let min = statsData.features[0].attributes[`min_${valueField}`];
    let max = statsData.features[0].attributes[`max_${valueField}`];
    let totalCount = statsData.features[0].attributes.total_count;
    let rangeSize = (max - min) / numberOfRanges;
    let results: RangeResult[] = [];

    for (let i = 0; i < numberOfRanges; i++) {
      let rangeStart = min + rangeSize * i;
      let rangeEnd = min + rangeSize * (i + 1);
      let where = `${valueField} >= ${rangeStart} AND ${valueField} < ${rangeEnd}`;
      let countQueryParams = buildQueryParams({
        f: "json",
        where: where,
        returnCountOnly: true,
        returnGeometry: false,
      });

      let countResponse = await context.fetcher.fetch({
        method: "GET",
        url: coda.withQueryParams(url, countQueryParams as any),
      });

      let countData = countResponse.body as {count: number};
      let count = countData.count;
      let rangeLabel = `${rangeStart.toFixed(2)} - ${rangeEnd.toFixed(2)}`;
      let percentage = totalCount > 0 ? count / totalCount : 0;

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
