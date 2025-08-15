import * as coda from "@codahq/packs-sdk";
import {analyzeRanges} from "../functions/analyzeRanges";
import {RangeResult_Schema} from "../schemas/RangeResult_Schema";

export const AnalyzeRanges: coda.FormulaDefinition<
  coda.ParamValues<[string, string, number, string | undefined]>,
  coda.ValueType.Array,
  typeof RangeResult_Schema
> = {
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
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: RangeResult_Schema,
  }),
  execute: async function (params, context) {
    return analyzeRanges(params as any, context);
  },
};

// WARNING - DO NOT DELETE, THIS IS THE ORIGINAL SOURCE CODE BELOW AND IS HERE FOR ROLLBACK PURPOSES. FOR NOW, TESTING THE NEW FORMAT ABOVE.

// export const AnalyzeRanges: coda.Formula<any> = {
//   name: 'AnalyzeRanges',
//   description: 'Analyzes a numeric field by grouping values into ranges.',
//   parameters: [
//     coda.makeParameter({
//       type: coda.ParameterType.String,
//       name: 'tableName',
//       description: 'Name of the table to query.',
//       required: true,
//     }),
//     coda.makeParameter({
//       type: coda.ParameterType.String,
//       name: 'valueField',
//       description: 'Name of the numeric field to analyze.',
//       required: true,
//     }),
//     coda.makeParameter({
//       type: coda.ParameterType.Number,
//       name: 'numberOfRanges',
//       description: 'Number of ranges to create.',
//       required: true,
//     }),
//     coda.makeParameter({
//       type: coda.ParameterType.String,
//       name: 'whereClause',
//       description: 'Optional SQL WHERE clause to filter records.',
//       required: false,
//     }),
//   ],
//   resultType: coda.ValueType.String,
//   schema: RangeResult_Schema,
//   execute: async function (params, context) {
//     return analyzeRanges(params, context);
//   },
// };

// export const MyFormula: coda.Formula<any> = {
//   name: "string",
//   description: "string",
//   parameters: [],
//   resultType: coda.ValueType.Array,
//   schema: generateResultType(RangeResult_Schema),
//   execute: async function([], context) {
//     // Same logic as sync table's execute
//     return []; // Returns array of objects matching schema
//   },
// };
