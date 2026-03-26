import * as coda from "@codahq/packs-sdk";
import {lookupParcelByOwner} from "../functions/lookupParcelByOwner";
import {LookupParcels_Schema} from "../schemas/LookupParcels_Schema";

export const LookupParcelByOwner = {
  name: "LookupParcelByOwner",
  description: "Looks up parcels by owner name.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "ownerName",
      description: "Name of the property owner.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: LookupParcels_Schema.items,
  execute: async (
    [ownerName]: [string],
    context: coda.ExecutionContext,
  ): Promise<coda.SchemaType<typeof LookupParcels_Schema>> => {
    return lookupParcelByOwner([ownerName], context);
  },
};
