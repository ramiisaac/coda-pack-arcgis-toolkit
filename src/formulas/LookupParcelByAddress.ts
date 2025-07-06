import * as coda from "@codahq/packs-sdk";
import {lookupParcelByAddress} from "../functions/lookupParcelByAddress";
import {LookupParcel_Schema} from "../schemas/LookupParcel_Schema";

export const LookupParcelByAddress: coda.FormulaDefinition<any, any, any> = {
  name: "LookupParcelByAddress",
  description: "Looks up a parcel by its address.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Address",
      description: "Street address of the parcel.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: LookupParcel_Schema,
  execute: async function (params, context) {
    return lookupParcelByAddress(params as [string], context);
  },
};
