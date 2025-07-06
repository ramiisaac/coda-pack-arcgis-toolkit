import * as coda from "@codahq/packs-sdk";
import {getRecordCount} from "../functions/getRecordCount";
import {CountResponse_Schema} from "../schemas/CountResponse_Schema";

export const GetRecordCount: coda.FormulaDefinition<any, any, any> = {
  name: "GetRecordCount",
  description:
    "Returns the total number of records in the specified feature layer.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "layerUrl",
      description: "URL of the feature layer.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "whereClause",
      description: "SQL where clause to filter features.",
      required: false,
    }),
  ],
  resultType: coda.ValueType.Number,
  schema: CountResponse_Schema,
  execute: async function (params, context) {
    return getRecordCount(params as [string, string | undefined], context);
  },
};
