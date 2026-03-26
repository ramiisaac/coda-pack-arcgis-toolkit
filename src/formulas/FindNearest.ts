import * as coda from "@codahq/packs-sdk";
import {findNearest} from "../functions/findNearest";
import {FindNearest_Schema} from "../schemas/FindNearest_Schema";

export const FindNearest = {
  name: "FindNearest",
  description: "Finds the nearest parcel to a given location.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "latitude",
      description: "Latitude of the location.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "longitude",
      description: "Longitude of the location.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: FindNearest_Schema,
  execute: async (
    [latitude, longitude]: [number, number],
    context: coda.ExecutionContext,
  ) => {
    return findNearest([latitude, longitude], context);
  },
};
