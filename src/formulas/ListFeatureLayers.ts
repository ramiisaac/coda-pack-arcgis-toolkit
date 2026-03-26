import * as coda from "@codahq/packs-sdk";
import {listFeatureLayers} from "../functions/listFeatureLayers";
import {ListFeatureLayers_Schema} from "../schemas/ListFeatureLayers_Schema";

interface RawListFeatureLayer {
  LAYER_ID?: number;
  LAYER_NAME?: string;
  DESCRIPTION?: string;
  GEOMETRY_TYPE?: string;
  HAS_Z?: boolean;
  HAS_M?: boolean;
}

export const ListFeatureLayers = {
  name: "ListFeatureLayers",
  description: "Lists all feature layers in an ArcGIS service.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "serviceName",
      description: "Name of the ArcGIS service.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: ListFeatureLayers_Schema,
  execute: async (
    [serviceName]: [string],
    context: coda.ExecutionContext,
  ): Promise<Array<coda.SchemaType<typeof ListFeatureLayers_Schema>>> => {
    const layers = (await listFeatureLayers([serviceName], context)) as
      | RawListFeatureLayer[]
      | undefined;

    return (layers ?? []).map((layer, index) => ({
      id: String(layer.LAYER_ID ?? index),
      LAYER_ID: typeof layer.LAYER_ID === "number" ? layer.LAYER_ID : index,
      LAYER_NAME: layer.LAYER_NAME ?? "",
      DESCRIPTION: layer.DESCRIPTION ?? "",
      GEOMETRY_TYPE: layer.GEOMETRY_TYPE ?? "",
      HAS_Z: Boolean(layer.HAS_Z),
      HAS_M: Boolean(layer.HAS_M),
    }));
  },
};
