import * as coda from "@codahq/packs-sdk";

// Schema matches the return type in AnalyzeRanges.ts:
// - rangeLabel is constructed as "start - end" string
// - count comes from countData.count
// - percentage is calculated as count/totalCount and formatted to 2 decimals
export const RangeResult_Schema = coda.makeObjectSchema({
  properties: {
    rangeLabel: {
      type: coda.ValueType.String,
      description: "The range interval in format 'start - end'",
    },
    count: {
      type: coda.ValueType.Number,
      description: "Number of values falling within this range",
    },
    percentage: {
      type: coda.ValueType.Number,
      description: "Percentage of total values falling within this range",
    },
  },
  displayProperty: "rangeLabel",
});

export type RangeResult = coda.SchemaType<typeof RangeResult_Schema>;
