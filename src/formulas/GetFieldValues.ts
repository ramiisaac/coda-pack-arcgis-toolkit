import * as coda from "@codahq/packs-sdk";
import {getFieldValues} from "../functions/getFieldValues";
import {GetFieldValues_Schema} from "../schemas/GetFieldValues_Schema";

export const GetFieldValues: coda.FormulaDefinition<any, any, any> = {
  name: "GetFieldValues",
  description: "Retrieves all unique values for a specified field.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "FieldName",
      description: "The name of the field to retrieve values for.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: GetFieldValues_Schema,
  execute: async function (params, context) {
    const result = await getFieldValues(params as [string], context);
    return result || [];
  },
};
