import * as coda from "@codahq/packs-sdk";
import {lookupParcelByAddress} from "../functions/lookupParcelByAddress";
import {LookupParcel_Schema} from "../schemas/LookupParcel_Schema";

export const LookupParcelByAddress = {
  name: "LookupParcelByAddress",
  description: "Looks up a parcel by its address.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "address",
      description: "Street address of the parcel.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: LookupParcel_Schema,
  execute: async (
    [address]: [string],
    context: coda.ExecutionContext,
  ): Promise<coda.SchemaType<typeof LookupParcel_Schema>> => {
    return lookupParcelByAddress([address], context);
  },
};
