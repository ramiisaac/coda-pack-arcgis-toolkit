import * as coda from "@codahq/packs-sdk";

export const GetFieldValues_Schema = coda.makeObjectSchema({
  properties: {
    VALUE: {type: coda.ValueType.String},
    COUNT: {type: coda.ValueType.Number},
  },
});
