import * as coda from "@codahq/packs-sdk";
import {calculateAverage} from "../functions/calculateAverage";

export const CalculateAverage = {
  name: "CalculateAverage",
  description:
    "Calculate average values for a numeric field, optionally grouped by another field.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "serviceName",
      description: "Name of the ArcGIS service.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "fieldName",
      description: "Name of the numeric field to average.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async (
    [serviceName, fieldName]: [string, string],
    context: coda.ExecutionContext,
  ): Promise<number> => {
    return calculateAverage([serviceName, fieldName], context);
  },
};
