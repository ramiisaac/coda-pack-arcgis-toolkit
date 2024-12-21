import * as coda from "@codahq/packs-sdk";
import { buildQueryParams, handleArcGISError } from "../helpers";

interface RangeResult {
  RANGE: string;
  COUNT: number;
  PERCENTAGE: number;
}

interface StatsResponse {
  features: Array<{
    attributes: {
      [key: string]: number;
    };
  }>;
}

interface CountResponse {
  count: number;
}

export const AnalyzeRanges = coda.makeFormula({
  name: "AnalyzeRanges",
  description: "Analyzes property values in specified ranges.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Table Name",
      description: "Name of the table to query.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Value Field",
      description: "The field to analyze.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "Number of Ranges",
      description:
        "Number of ranges to divide the values into (between 2 and 20).",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: {type: coda.ValueType.Object, properties: {
      RANGE: { type: coda.ValueType.String },
      COUNT: { type: coda.ValueType.Number },
      PERCENTAGE: { type: coda.ValueType.Number },
    },
    displayProperty: "RANGE",
  },
  execute: async function (
    [tableName, valueField, numberOfRanges]: [string, string, number],
    context: coda.ExecutionContext
  ): Promise<RangeResult[]> {
    try {
      if (numberOfRanges < 2 || numberOfRanges > 20) {
        throw new coda.UserVisibleError(
          "Number of ranges must be between 2 and 20."
        );
      }
      const statsUrl = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
      const statsParams = {
        f: "json",
        where: "1=1",
        outFields: valueField,
        returnGeometry: false,
        statistics: `MIN(${valueField}) min_${valueField}, MAX(${valueField}) max_${valueField}, COUNT(${valueField}) total_count`,
      };
      const statsQuery = buildQueryParams(statsParams);
      const statsResponse = await context.fetcher.fetch({
        method: "GET",
        url: coda.withQueryParams(statsUrl, statsQuery),
      });

      const statsData = statsResponse.body as StatsResponse;
      if (!statsData.features || statsData.features.length === 0) {
        throw new coda.UserVisibleError(
          "No data found in the specified table."
        );
      }

      const stats = statsData.features[0].attributes;
      const min = stats[`min_${valueField}`];
      const max = stats[`max_${valueField}`];
      const totalCount = stats[`total_count`];
      const rangeSize = (max - min) / numberOfRanges;

      const currencyFormatter = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      });

      const results: RangeResult[] = [];
      for (let i = 0; i < numberOfRanges; i++) {
        const lower = min + i * rangeSize;
        const upper = i === numberOfRanges - 1 ? max : lower + rangeSize;
        const rangeLabel = `${currencyFormatter.format(lower)} - ${currencyFormatter.format(upper)}`;

        const countParams = {
          f: "json",
          where: `${valueField} >= ${lower} AND ${valueField} ${i === numberOfRanges - 1 ? "<=" : "<"} ${upper}`,
          returnCountOnly: true,
        };
        const countQuery = buildQueryParams(countParams);
        const countResponse = await context.fetcher.fetch({
          method: "GET",
          url: coda.withQueryParams(statsUrl, countQuery),
        });

        const count = (countResponse.body as CountResponse).count || 0;
        const percentage = totalCount > 0 ? (count / totalCount) * 100 : 0;

        results.push({
          RANGE: rangeLabel,
          COUNT: count,
          PERCENTAGE: Number(percentage.toFixed(2)),
        });
      }

      return results;
    } catch (error) {
      return handleArcGISError(error);
    }
  },
});