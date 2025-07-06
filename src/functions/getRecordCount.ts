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
    const url = `${layerUrl}/query?${buildQueryParams(queryParams)}`;
    const response = await context.fetcher.fetch({
      url,
      method: "GET",
    });
    if (response.status !== 200) {
      throw new coda.UserVisibleError(
        `Failed to fetch record count: ${response.status} ${response.statusText}`,
      );
    }
    const data = response.body as {count: number};
    return data.count;
  } catch (error: any) {
    throw handleArcGISError(error);
  }
}
