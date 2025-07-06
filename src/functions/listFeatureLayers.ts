import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {ArcGISLayer, ArcGISLayerResponse} from "../types/schemas";

export async function listFeatureLayers(
  [serviceName]: [string],
  context: coda.ExecutionContext,
): Promise<coda.SchemaType<typeof coda.makeObjectSchema>[]> {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer?f=json`;
    const response = await context.fetcher.fetch({
      method: "GET",
      url,
    });
    const data = response.body as ArcGISLayerResponse;

    if (data.error) {
      throw new coda.UserVisibleError(`ArcGIS Error: ${data.error.message}`);
    }

    if (!data.layers || !Array.isArray(data.layers)) {
      throw new coda.UserVisibleError(
        "No feature layers found or invalid response from ArcGIS server.",
      );
    }

    return data.layers.map((layer: ArcGISLayer) => ({
      LAYER_ID: layer.id,
      LAYER_NAME: layer.name,
      DESCRIPTION: layer.description || "",
      GEOMETRY_TYPE: layer.geometryType || "",
      HAS_Z: layer.hasZ || false,
      HAS_M: layer.hasM || false,
    }));
  } catch (error) {
    throw handleArcGISError(error);
  }
}
