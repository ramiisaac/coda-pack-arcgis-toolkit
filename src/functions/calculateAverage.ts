import * as coda from "@codahq/packs-sdk";
import {buildQueryParams, handleArcGISError} from "../helpers/arcgis";
import {ArcGISResponse} from "../types/schemas";

export async function calculateAverage(
  [serviceName, fieldName]: [string, string],
  context: coda.ExecutionContext,
): Promise<number> {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer/0/query`;
    const params = buildQueryParams({
      f: "json",
      outStatistics: `[{"statisticType":"avg","onStatisticField":"${fieldName}","outStatisticFieldName":"average"}]`,
      returnGeometry: false,
    });

    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${serviceName}/query?${params}`,
    });

    const data = response.body as ArcGISResponse;
    handleArcGISError(data);

    if (!data.features || data.features.length === 0) {
      throw new coda.UserVisibleError("No data found to calculate average.");
    }

    const average = data.features[0].attributes.average as number;
    return average;
  } catch (error) {
    if (error instanceof Error) {
      throw new coda.UserVisibleError(error.message);
    }
    throw new coda.UserVisibleError(
      "An unknown error occurred while calculating average.",
    );
  }
}
