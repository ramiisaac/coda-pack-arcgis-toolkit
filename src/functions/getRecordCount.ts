import * as coda from "@codahq/packs-sdk";
import {buildQueryParams, handleArcGISError} from "../helpers/arcgis";
import {QueryParameters} from "../types/schemas";

export async function getRecordCount(
  [layerUrl, whereClause]: [string, string | undefined],
  context: coda.ExecutionContext,
): Promise<number> {
  try {
    let queryParams: QueryParameters = {
      f: "json",
      where: whereClause || "1=1",
      returnCountOnly: true,
    };
    let url = `${layerUrl}/query?${buildQueryParams(queryParams)}`;
    let response = await context.fetcher.fetch({
      url: url,
      method: "GET",
    });
    if (response.status !== 200) {
      throw new coda.UserVisibleError(
        `Failed to fetch record count: ${response.status} ${response.statusText}`,
      );
    }
    let data = response.body as {count: number};
    return data.count;
  } catch (error: any) {
    throw handleArcGISError(error);
  }
}
