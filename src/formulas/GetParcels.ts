import * as coda from "@codahq/packs-sdk";
import {getParcels} from "../functions/getParcels";
import {GetParcels_Schema} from "../schemas/GetParcels_Schema";

export const GetParcels = {
  name: "GetParcels",
  description: "Retrieves multiple parcels based on search criteria.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "searchQuery",
      description: "Search query to filter parcels.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: GetParcels_Schema,
  execute: async (
    [searchQuery]: [string],
    context: coda.ExecutionContext,
  ): Promise<Array<coda.SchemaType<typeof GetParcels_Schema>>> => {
    return getParcels([searchQuery], context);
  },
};
