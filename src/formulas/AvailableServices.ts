import * as coda from "@codahq/packs-sdk";
import {availableServices} from "../functions/availableServices";
import {
  ServiceResult,
  ServiceResult_Schema,
} from "../schemas/ServiceResult_Schema";

export const AvailableServices = {
  name: "AvailableServices",
  description: "Lists available services from an ArcGIS server.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "baseUrl",
      description: "Base URL of the ArcGIS server.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: ServiceResult_Schema,
  execute: async (
    [baseUrl]: [string],
    context: coda.ExecutionContext,
  ): Promise<ServiceResult[]> => {
    return availableServices([baseUrl], context);
  },
};
