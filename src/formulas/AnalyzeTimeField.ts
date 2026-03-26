import * as coda from "@codahq/packs-sdk";
import {analyzeTimeField} from "../functions/analyzeTimeField";
import {AnalyzeTimeField_Schema} from "../schemas/AnalyzeTimeField_Schema";

export const AnalyzeTimeField = {
  name: "AnalyzeTimeField",
  description:
    "Analyzes a time field in an ArcGIS Feature Layer to find the minimum and maximum time values.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "tableName",
      description: "The name of the ArcGIS Feature Layer.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "timeFieldName",
      description: "The name of the time field to analyze.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "whereClause",
      description: "A where clause to filter the features.",
      required: false,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: AnalyzeTimeField_Schema,
  execute: async (
    [tableName, timeFieldName, whereClause]: [string, string, string?],
    context: coda.ExecutionContext,
  ): Promise<coda.SchemaType<typeof AnalyzeTimeField_Schema> | null> => {
    return analyzeTimeField(tableName, timeFieldName, whereClause, context);
  },
};
