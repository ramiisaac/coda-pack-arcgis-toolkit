import * as coda from "@codahq/packs-sdk";
import {fetchAllPages, handleArcGISError} from "../helpers/arcgis";
import {QueryParameters} from "../types/schemas";

export async function getServiceFeatures(
  [layerUrl, whereClause, outFields]: [
    string,
    string | undefined,
    string[] | undefined,
  ],
  context: coda.ExecutionContext,
): Promise<any[]> {
  try {
    const params: QueryParameters = {
      f: "json",
      where: whereClause || "1=1",
      outFields: outFields?.join(",") || "*",
      returnGeometry: true,
    };

    const features = await fetchAllPages<any>(
      context,
      `${layerUrl}/query`,
      params,
    );

    if (!features.features) {
      throw new coda.UserVisibleError("No features found in this layer.");
    }

    return features.features.map((feature: any) => ({
      OBJECTID: feature.attributes.OBJECTID,
      ATTRIBUTES: feature.attributes,
      GEOMETRY: feature.geometry,
    }));
  } catch (error) {
    throw handleArcGISError(error);
  }
}
