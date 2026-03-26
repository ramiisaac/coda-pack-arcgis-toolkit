import * as coda from "@codahq/packs-sdk";
import {lookupParcelByAPN} from "../functions/lookupParcelByAPN";
import {LookupParcel_Schema} from "../schemas/LookupParcel_Schema";

export const LookupParcelByAPN = {
  name: "LookupParcelByAPN",
  description: "Looks up a parcel by its Assessor Parcel Number (APN).",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "apn",
      description: "Assessor Parcel Number.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: LookupParcel_Schema,
  execute: async (
    [apn]: [string],
    context: coda.ExecutionContext,
  ): Promise<coda.SchemaType<typeof LookupParcel_Schema>> => {
    return lookupParcelByAPN([apn], context);
  },
};
