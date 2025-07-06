import * as coda from "@codahq/packs-sdk";
import {inspectService} from "../functions/inspectService";
import {InspectService_Schema} from "../schemas/InspectService_Schema";

export const InspectService: coda.FormulaDefinition<any, any, any> = {
  name: "InspectService",
  description: "Inspects the details of an ArcGIS service.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "serviceName",
      description: "Name of the ArcGIS service to inspect.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: InspectService_Schema,
  execute: async function (params, context) {
    return inspectService(params as [string], context);
  },
};
