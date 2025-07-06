import * as coda from "@codahq/packs-sdk";
import {listFeatureLayers} from "../functions/listFeatureLayers";
import {ListFeatureLayers_Schema} from "../schemas/ListFeatureLayers_Schema";

export const ListFeatureLayers: coda.FormulaDefinition<any, any, any> = {
  name: "ListFeatureLayers",
  description: "Lists all feature layers in an ArcGIS service.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Service Name",
      description: "Name of the ArcGIS service.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: ListFeatureLayers_Schema,
  execute: async function (params, context) {
    return listFeatureLayers(params as [string], context);
  },
};
