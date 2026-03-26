import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {ListFeatureLayers_Schema} from "../schemas/ListFeatureLayers_Schema";
import {ArcGISLayer, ArcGISLayerResponse} from "../types/schemas";

export async function listFeatureLayers(
  [serviceName]: [string],
  context: coda.ExecutionContext,
): Promise<Array<coda.SchemaType<typeof ListFeatureLayers_Schema>>> {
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

    if (!Array.isArray(data.layers)) {
      throw new coda.UserVisibleError(
        "No feature layers found or invalid response from ArcGIS server.",
      );
    }

    return data.layers.map(
      (
        layer: ArcGISLayer,
        index: number,
      ): coda.SchemaType<typeof ListFeatureLayers_Schema> => ({
        id: String(layer.id ?? index),
        LAYER_ID: typeof layer.id === "number" ? layer.id : index,
        LAYER_NAME: layer.name ?? "",
        DESCRIPTION: layer.description ?? "",
        GEOMETRY_TYPE: layer.geometryType ?? "",
        HAS_Z: Boolean(layer.hasZ),
        HAS_M: Boolean(layer.hasM),
      }),
    );
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    handleArcGISError(error);
    throw new coda.UserVisibleError("Failed to list feature layers.");
  }
}
