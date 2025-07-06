import * as coda from "@codahq/packs-sdk";
import {getServiceFeatures} from "../functions/getServiceFeatures";
import {ServiceFeature_Schema} from "../schemas/ServiceFeature_Schema";

export const GetServiceFeatures: coda.FormulaDefinition<any, any, any> = {
  name: "GetServiceFeatures",
  description: "Retrieves features from an ArcGIS service.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "layerUrl",
      description: "URL of the ArcGIS service layer.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "whereClause",
      description: "SQL where clause to filter features.",
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.StringArray,
      name: "outFields",
      description: "Array of fields to include in the output.",
      required: false,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: ServiceFeature_Schema,
  execute: async function (params, context) {
    return getServiceFeatures(
      params as [string, string | undefined, string[] | undefined],
      context,
    );
  },
};
