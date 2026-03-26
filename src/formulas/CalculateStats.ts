import * as coda from "@codahq/packs-sdk";
import {calculateStats} from "../functions/calculateStats";
import {CalculateStats_Schema} from "../schemas/CalculateStats_Schema";

export const CalculateStats = {
  name: "CalculateStats",
  description:
    "Calculates statistics for a field with optional filtering and grouping.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "tableName",
      description: "Name of the table to query.",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "fieldToCalculate",
      description: "The field to calculate statistics for.",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "whereClause",
      description: "SQL WHERE clause to filter features.",
      optional: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "groupByField",
      description: "The field to group by (for example, ZONING).",
      optional: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: CalculateStats_Schema,
  execute: async (
    [tableName, fieldToCalculate, whereClause, groupByField]: [
      string,
      string,
      string | undefined,
      string | undefined,
    ],
    context: coda.ExecutionContext,
  ) => {
    return calculateStats(
      [tableName, fieldToCalculate, whereClause, groupByField],
      context,
    );
  },
};
