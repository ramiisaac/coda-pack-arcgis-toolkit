import * as coda from "@codahq/packs-sdk";

export const CalculateAverage_Schema = coda.makeObjectSchema({
  properties: {
    average: {type: coda.ValueType.Number},
  },
});
