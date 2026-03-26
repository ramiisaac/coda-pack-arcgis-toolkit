import * as coda from "@codahq/packs-sdk";
import {getFieldValues} from "../functions/getFieldValues";
import {GetFieldValues_Schema} from "../schemas/GetFieldValues_Schema";

export const GetFieldValues = {
  name: "GetFieldValues",
  description: "Retrieves all unique values for a specified field.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "fieldName",
      description: "The name of the field to retrieve values for.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: GetFieldValues_Schema,
  execute: async (
    [fieldName]: [string],
    context: coda.ExecutionContext,
  ): Promise<coda.SchemaType<typeof GetFieldValues_Schema>[]> => {
    const result = await getFieldValues([fieldName], context);
    return result || [];
  },
};
