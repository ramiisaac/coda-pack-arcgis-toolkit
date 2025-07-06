import * as coda from "@codahq/packs-sdk";

export const AnalyzeTimeField_Schema = coda.makeObjectSchema({
  properties: {
    MIN_TIME: {type: coda.ValueType.String},
    MAX_TIME: {type: coda.ValueType.String},
    COUNT: {type: coda.ValueType.Number},
  },
});
