import * as coda from "@codahq/packs-sdk";
import {queryFeatures} from "../functions/queryFeatures";
import {makeNumberParameter, makeStringParameter} from "../helpers/formula";
import {QueryFeatures_Schema} from "../schemas/QueryFeatures_Schema";

export const QueryFeatures: coda.FormulaDefinition<any, any, any> = {
  name: "QueryFeatures",
  description:
    "Queries features from an ArcGIS service with specified fields and conditions.",
  parameters: [
    makeStringParameter("serviceName", "Name of the ArcGIS service"),
    makeStringParameter("fields", "Comma-separated list of fields to return", {
      optional: true,
    }),
    makeStringParameter("where", "SQL where clause for filtering", {
      optional: true,
    }),
    makeNumberParameter("maxRecords", "Maximum number of records to return", {
      optional: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: QueryFeatures_Schema,
  execute: async function (params, context) {
    return queryFeatures(
      params as [
        string,
        string | undefined,
        string | undefined,
        number | undefined,
      ],
      context,
    );
  },
};
