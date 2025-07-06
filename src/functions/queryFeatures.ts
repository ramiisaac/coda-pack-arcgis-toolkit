import * as coda from "@codahq/packs-sdk";
import {FeatureSchema} from "../formulas/FeatureSchema";
import {handleArcGISError} from "../helpers/arcgis";
import {QueryParameters} from "../types/schemas";

export async function queryFeatures(
  [serviceName, fields, where, maxRecords]: [
    string,
    string | undefined,
    string | undefined,
    number | undefined,
  ],
  context: coda.ExecutionContext,
): Promise<coda.SchemaType<typeof FeatureSchema>[]> {
  try {
    const params: QueryParameters = {
      f: "json",
      outFields: fields?.split(",").map(f => f.trim()) || ["*"],
      where: where || "1=1",
      resultRecordCount: maxRecords || 1000,
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(`${serviceName}/query`, params),
    });
    const data = response.body;
    handleArcGISError(data);

    if (!data.features || data.features.length === 0) {
      throw new coda.UserVisibleError("No features found for the given query.");
    }

    return data.features.map((feature: any) => ({
      objectId: feature.attributes.OBJECTID,
      attributes: feature.attributes,
    }));
  } catch (error) {
    handleArcGISError(error);
    throw new coda.UserVisibleError("Failed to execute QueryFeatures.");
  }
}
