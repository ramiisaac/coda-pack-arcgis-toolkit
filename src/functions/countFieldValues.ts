import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {FeatureResponse, QueryParameters} from "../types/schemas";

export async function countFieldValues(
  [tableName, fieldName]: [string, string],
  context: coda.ExecutionContext,
) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    const params: QueryParameters = {
      f: "json",
      returnGeometry: false,
      where: "1=1",
      outFields: [fieldName ?? ""],
      orderByFields: [fieldName ?? ""],
      groupByFieldsForStatistics: fieldName ?? "",
      statistics: `COUNT(${fieldName}) as count_${fieldName}`,
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, params),
    });
    const responseBody = response.body as FeatureResponse;
    const statistics = responseBody.features || [];

    if (!statistics.length) {
      throw new coda.UserVisibleError(
        "No values found for the specified field.",
      );
    }
    return statistics.map(stat => ({
      FIELD_VALUE: String(
        stat.attributes[fieldName as keyof typeof stat.attributes] ?? "",
      ),
      COUNT: Number(stat.attributes[`count_${fieldName}`] ?? 0),
    }));
  } catch (error) {
    handleArcGISError(error);
    throw error; // Re-throw the error after handling it.
  }
}
