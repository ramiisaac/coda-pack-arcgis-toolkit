import * as coda from "@codahq/packs-sdk";
import {calculateStats} from "../functions/calculateStats";
import {CalculateStats_Schema} from "../schemas/CalculateStats_Schema";

export const CalculateStats: coda.FormulaDefinition<any, any, any> = {
  name: "CalculateStats",
  description:
    "Calculates statistics for a field with optional filtering and grouping.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Table Name",
      description: "Name of the table to query.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Field to Calculate",
      description: "The field to calculate statistics for.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Where Clause",
      description: "SQL WHERE clause to filter features.",
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "Group By Field",
      description: "The field to group by (e.g., ZONING).",
      required: false,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: CalculateStats_Schema,
  execute: async function (params, context) {
    return calculateStats(
      params as [string, string, string | undefined, string | undefined],
      context,
    );
  },
};
