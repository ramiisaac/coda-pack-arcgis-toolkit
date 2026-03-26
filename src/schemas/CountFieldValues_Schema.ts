import * as coda from "@codahq/packs-sdk";

export const CountFieldValues_Schema = coda.makeObjectSchema({
  properties: {
    FIELD_VALUE: {type: coda.ValueType.String},
    COUNT: {type: coda.ValueType.Number},
  },
  displayProperty: "FIELD_VALUE",
});

export type CountFieldValuesResult = coda.SchemaType<
  typeof CountFieldValues_Schema
>;
