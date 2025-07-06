import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {QueryParameters, StatisticsResponse} from "../types/schemas";

export async function calculateStats(
  [tableName, fieldToCalculate, whereClause, groupByField]: [
    string,
    string,
    string | undefined,
    string | undefined,
  ],
  context: coda.ExecutionContext,
) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    const queryParams: QueryParameters = {
      f: "json",
      where: whereClause || "1=1",
      outFields: [fieldToCalculate],
      returnGeometry: false,
      statistics: `AVG(${fieldToCalculate}) avg, MIN(${fieldToCalculate}) min, MAX(${fieldToCalculate}) max, SUM(${fieldToCalculate}) total`,
      groupByFieldsForStatistics: groupByField,
      orderByFields: groupByField,
    };

    const response = await context.fetcher.fetch({
      method: "GET",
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
        GROUP: String(group.attributes[groupByField] ?? ""),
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
}
