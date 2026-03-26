import * as coda from "@codahq/packs-sdk";
import {getFeatureLayers} from "../functions/getFeatureLayers";
import {GetFeatureLayers_Schema} from "../schemas/GetFeatureLayers_Schema";

export const GetFeatureLayers = {
  name: "GetFeatureLayers",
  description: "Retrieves all feature layers from an ArcGIS REST service.",
  parameters: [],
  resultType: coda.ValueType.Array,
  items: GetFeatureLayers_Schema,
  execute: async (
    _args: [],
    context: coda.ExecutionContext,
  ): Promise<coda.SchemaType<typeof GetFeatureLayers_Schema>[]> => {
    return getFeatureLayers(context);
  },
};
