import * as coda from "@codahq/packs-sdk";
import {countFieldValues} from "../functions/countFieldValues";

const CountFieldValueItemSchema = coda.makeObjectSchema({
  properties: {
    FIELD_VALUE: {type: coda.ValueType.String},
    COUNT: {type: coda.ValueType.Number},
  },
  displayProperty: "FIELD_VALUE",
});

export const CountFieldValues = {
  name: "CountFieldValues",
  description: "Counts the number of unique values for a specified field.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "tableName",
      description: "The name of the table to count unique values for.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "fieldName",
      description: "The name of the field to count unique values for.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: CountFieldValueItemSchema,
  execute: async (
    [tableName, fieldName]: [string, string],
    context: coda.ExecutionContext,
  ) => {
    return countFieldValues([tableName, fieldName], context);
  },
};
