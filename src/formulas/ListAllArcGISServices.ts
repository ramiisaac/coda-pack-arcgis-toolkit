import * as coda from "@codahq/packs-sdk";
import { listAllArcGISServices } from "../functions/listAllArcGISServices";
import { ListAllArcGISServices_Schema } from "../schemas/ListAllArcGISServices_Schema";

export const ListAllArcGISServices: coda.FormulaDefinition<any, any, any> = {
  name: "ListAllArcGISServices",
  description: "Lists all available ArcGIS services.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Base URL",
      description: "Base URL of the ArcGIS server.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Service Type",
      description:
        "Type of service to filter by (e.g., FeatureServer, MapServer).",
      optional: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: ListAllArcGISServices_Schema,
  execute: async function (params, context) {
    return listAllArcGISServices(
      params as [string, string | undefined],
      context,
    );
  },
};
