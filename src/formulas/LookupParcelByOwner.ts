import * as coda from "@codahq/packs-sdk";
import {lookupParcelByOwner} from "../functions/lookupParcelByOwner";
import {LookupParcels_Schema} from "../schemas/LookupParcels_Schema";

export const LookupParcelByOwner: coda.FormulaDefinition<any, any, any> = {
  name: "LookupParcelByOwner",
  description: "Looks up parcels by owner name.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Owner Name",
      description: "Name of the property owner.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: LookupParcels_Schema,
  execute: async function (params, context) {
    return lookupParcelByOwner(params as [string], context);
  },
};
