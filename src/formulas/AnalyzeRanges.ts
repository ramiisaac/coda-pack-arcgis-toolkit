import * as coda from "@codahq/packs-sdk";
import {analyzeRanges} from "../functions/analyzeRanges";
import {RangeResult_Schema} from "../schemas/RangeResult_Schema";

export const AnalyzeRanges = {
  name: "AnalyzeRanges",
  description: "Analyzes a numeric field by grouping values into ranges.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "tableName",
      description: "Name of the table to query.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "valueField",
      description: "Name of the numeric field to analyze.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "numberOfRanges",
      description: "Number of ranges to create.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "whereClause",
      description: "Optional SQL WHERE clause to filter records.",
      required: false,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: RangeResult_Schema,
  execute: async (
    [tableName, valueField, numberOfRanges, whereClause]: [
      string,
      string,
      number,
      string | undefined,
    ],
    context: coda.ExecutionContext,
  ) => {
    return analyzeRanges(
      [tableName, valueField, numberOfRanges, whereClause],
      context,
    );
  },
};
