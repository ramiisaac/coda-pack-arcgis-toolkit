import * as coda from "@codahq/packs-sdk";
import {analyzeTimeField} from "../functions/analyzeTimeField";
import {makeStringParameter} from "../helpers/formula";
import {AnalyzeTimeField_Schema} from "../schemas/AnalyzeTimeField_Schema";

export const AnalyzeTimeField: coda.FormulaDefinition<any, any, any> = {
  name: "AnalyzeTimeField",
  description:
    "Analyzes a time field in an ArcGIS Feature Layer to find the minimum and maximum time values.",
  parameters: [
    makeStringParameter("tableName", "The name of the ArcGIS Feature Layer."),
    makeStringParameter(
      "timeFieldName",
      "The name of the time field to analyze.",
    ),
    makeStringParameter(
      "whereClause",
      "A where clause to filter the features. Optional.",
      {optional: true},
    ),
  ],
  resultType: coda.ValueType.Object,
  schema: AnalyzeTimeField_Schema,
  execute: async function (params, context) {
    const [tableName, timeFieldName, whereClause] = params as [
      string,
      string,
      string | undefined,
    ];
    return analyzeTimeField(tableName, timeFieldName, whereClause, context);
  },
};
