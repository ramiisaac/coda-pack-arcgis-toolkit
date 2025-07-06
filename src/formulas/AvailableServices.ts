import * as coda from "@codahq/packs-sdk";
import {availableServices} from "../functions/availableServices";
import {ServiceResult_Schema} from "../schemas/ServiceResult_Schema";

export const AvailableServices: coda.FormulaDefinition<any, any, any> = {
  name: "AvailableServices",
  description: "Lists available services from an ArcGIS server.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "baseUrl",
      description: "Base URL of the ArcGIS server",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: ServiceResult_Schema,
  execute: async function (params, context) {
    return availableServices(params as [string], context);
  },
};
