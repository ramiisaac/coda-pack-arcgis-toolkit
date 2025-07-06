import * as coda from "@codahq/packs-sdk";
import {countFieldValues} from "../functions/countFieldValues";
import {CountFieldValues_Schema} from "../schemas/CountFieldValues_Schema";

export const CountFieldValues: coda.FormulaDefinition<any, any, any> = {
  name: "CountFieldValues",
  description: "Counts the number of unique values for a specified field.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "TableName",
      description: "The name of the table to count unique values for.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "FieldName",
      description: "The name of the field to count unique values for.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: CountFieldValues_Schema,
  execute: async function (params, context) {
    return countFieldValues(params as [string, string], context);
  },
};
