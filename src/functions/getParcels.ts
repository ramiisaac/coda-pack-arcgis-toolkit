import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {GetParcels_Schema} from "../schemas/GetParcels_Schema";

interface ArcGISSearchResult {
  id?: string;
  title?: string;
  description?: string;
  url?: string;
}

interface ArcGISSearchResponse {
  results?: ArcGISSearchResult[];
}

export async function getParcels(
  [searchQuery]: [string],
  context: coda.ExecutionContext,
): Promise<Array<coda.SchemaType<typeof GetParcels_Schema>>> {
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams("https://arcgis.com/sharing/rest/search", {
        f: "json",
        q: searchQuery,
        type: "Feature Service",
      }),
    });

    const data = response.body as ArcGISSearchResponse;
    const results = data.results ?? [];

    return results.map(item => ({
      name: item.title ?? "",
      description: item.description ?? "",
      address: "",
      value: 0,
      acres: 0,
      zoning: "",
      saleDate: "",
      url: item.id
        ? `https://arcgis.com/apps/webappviewer/index.html?id=${item.id}`
        : (item.url ?? ""),
    }));
  } catch (error) {
    throw handleArcGISError(error);
  }
}
