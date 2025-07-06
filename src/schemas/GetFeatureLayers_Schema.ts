import * as coda from "@codahq/packs-sdk";

export const GetFeatureLayers_Schema = coda.makeObjectSchema({
  properties: {
    name: {type: coda.ValueType.String},
  },
});
