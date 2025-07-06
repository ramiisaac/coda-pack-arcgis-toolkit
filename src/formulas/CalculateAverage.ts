import * as coda from "@codahq/packs-sdk";
import {calculateAverage} from "../functions/calculateAverage";
import {makeStringParameter} from "../helpers/formula";

export const CalculateAverage: coda.NumericFormulaDef<any> = {
  name: "CalculateAverage",
  description:
    "Calculate average values for a numeric field, optionally grouped by another field.",
  parameters: [
    makeStringParameter("serviceName", "Name of the ArcGIS service"),
    makeStringParameter("fieldName", "Name of the numeric field to average"),
  ],
  resultType: coda.ValueType.Number,
  execute: async function (params, context) {
    return calculateAverage(params as [string, string], context);
  },
};
