import * as coda from "@codahq/packs-sdk";
import {lookupParcelByAPN} from "../functions/lookupParcelByAPN";
import {LookupParcel_Schema} from "../schemas/LookupParcel_Schema";

export const LookupParcelByAPN: coda.FormulaDefinition<any, any, any> = {
  name: "LookupParcelByAPN",
  description: "Looks up a parcel by its Assessor Parcel Number (APN).",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "APN",
      description: "Assessor Parcel Number.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: LookupParcel_Schema,
  execute: async function (params, context) {
    return lookupParcelByAPN(params as [string], context);
  },
};
