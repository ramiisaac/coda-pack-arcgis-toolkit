import * as coda from "@codahq/packs-sdk";
import {queryFeatures} from "../functions/queryFeatures";
import {QueryFeatures_Schema} from "../schemas/QueryFeatures_Schema";

type QueryFeaturesResult = coda.SchemaType<typeof QueryFeatures_Schema>;

export const QueryFeatures = {
  name: "QueryFeatures",
  description:
    "Queries features from an ArcGIS service with specified fields and conditions.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "serviceName",
      description: "Name of the ArcGIS service.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "fields",
      description: "Comma-separated list of fields to return.",
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "where",
      description: "SQL where clause for filtering.",
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "maxRecords",
      description: "Maximum number of records to return.",
      required: false,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: QueryFeatures_Schema,
  execute: async (
    [serviceName, fields, where, maxRecords]: [
      string,
      string | undefined,
      string | undefined,
      number | undefined,
    ],
    context: coda.ExecutionContext,
  ): Promise<QueryFeaturesResult[]> => {
    return queryFeatures([serviceName, fields, where, maxRecords], context);
  },
};
