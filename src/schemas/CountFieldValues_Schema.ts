import * as coda from "@codahq/packs-sdk";

export const CountFieldValues_Schema = coda.makeObjectSchema({
  properties: {
    FIELD_VALUE: {type: coda.ValueType.String},
    COUNT: {type: coda.ValueType.Number},
  },
  items: coda.makeObjectSchema({
    properties: {
      FIELD_VALUE: {type: coda.ValueType.String},
      COUNT: {type: coda.ValueType.Number},
    },
  }),
});
