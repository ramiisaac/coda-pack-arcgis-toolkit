import * as coda from "@codahq/packs-sdk";

export const QueryFeatures_Schema = coda.makeObjectSchema({
  properties: {
    objectId: {type: coda.ValueType.Number},
    attributes: {type: coda.ValueType.Object, properties: {}},
  },
});
