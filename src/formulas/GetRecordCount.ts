import * as coda from "@codahq/packs-sdk";
import {getRecordCount} from "../functions/getRecordCount";

export const GetRecordCount = {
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
  execute: async (
    [layerUrl, whereClause]: [string, string?],
    context: coda.ExecutionContext,
  ): Promise<number> => {
    return getRecordCount([layerUrl, whereClause], context);
  },
};
