import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {QueryParameters} from "../types/schemas";

interface StatisticsFeature {
  attributes: Record<string, string | number | boolean | null | undefined>;
}

interface StatisticsResponse {
  features?: StatisticsFeature[];
  error?: {
    code: number;
    message: string;
  };
}

interface GroupStatsResult {
  GROUP: string;
  AVERAGE: number;
  MINIMUM: number;
  MAXIMUM: number;
  TOTAL: number;
}

interface CalculateStatsResult {
  AVERAGE?: number;
  MINIMUM?: number;
  MAXIMUM?: number;
  TOTAL?: number;
  GROUP_STATS?: GroupStatsResult[];
}

export async function calculateStats(
  [tableName, fieldToCalculate, whereClause, groupByField]: [
    string,
    string,
    string | undefined,
    string | undefined,
  ],
  context: coda.ExecutionContext,
): Promise<CalculateStatsResult> {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;

    const queryParams: QueryParameters = {
      f: "json",
      where: whereClause || "1=1",
      outFields: fieldToCalculate,
      returnGeometry: false,
      outStatistics: JSON.stringify([
        {
          statisticType: "avg",
          onStatisticField: fieldToCalculate,
          outStatisticFieldName: "avg",
        },
        {
          statisticType: "min",
          onStatisticField: fieldToCalculate,
          outStatisticFieldName: "min",
        },
        {
          statisticType: "max",
          onStatisticField: fieldToCalculate,
          outStatisticFieldName: "max",
        },
        {
          statisticType: "sum",
          onStatisticField: fieldToCalculate,
          outStatisticFieldName: "total",
        },
      ]),
    };

    if (groupByField) {
      queryParams.groupByFieldsForStatistics = groupByField;
      queryParams.orderByFields = groupByField;
    }

    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, queryParams),
    });

    const data = response.body as StatisticsResponse;
    handleArcGISError(data);

    const groupStats = data.features ?? [];
    const result: CalculateStatsResult = {};

    if (groupStats.length > 0) {
      const firstAttributes = groupStats[0].attributes;
      result.AVERAGE = Number(firstAttributes.avg ?? 0);
      result.MINIMUM = Number(firstAttributes.min ?? 0);
      result.MAXIMUM = Number(firstAttributes.max ?? 0);
      result.TOTAL = Number(firstAttributes.total ?? 0);
    }

    if (groupByField && groupStats.length > 0) {
      result.GROUP_STATS = groupStats.map(
        (group: StatisticsFeature): GroupStatsResult => ({
          GROUP: String(group.attributes[groupByField] ?? ""),
          AVERAGE: Number(group.attributes.avg ?? 0),
          MINIMUM: Number(group.attributes.min ?? 0),
          MAXIMUM: Number(group.attributes.max ?? 0),
          TOTAL: Number(group.attributes.total ?? 0),
        }),
      );
    }

    return result;
  } catch (error) {
    throw handleArcGISError(error);
  }
}
