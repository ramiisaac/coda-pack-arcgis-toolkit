import * as coda from "@codahq/packs-sdk";
import {buildQueryParams, handleArcGISError} from "../helpers/arcgis";
import {QueryParameters} from "../types/schemas";

export async function getRecordCount(
  [layerUrl, whereClause]: [string, string | undefined],
  context: coda.ExecutionContext,
): Promise<number> {
  try {
    const queryParams: QueryParameters = {
      f: "json",
      where: whereClause || "1=1",
      returnCountOnly: true,
    };

    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${layerUrl}/query?${buildQueryParams(queryParams)}`,
    });

    if (response.status >= 400) {
      throw new coda.UserVisibleError(
        `Failed to fetch record count: ${response.status}`,
      );
    }

    const data = response.body as {count?: number};
    return typeof data.count === "number" ? data.count : 0;
  } catch (error) {
    throw handleArcGISError(error);
  }
}
