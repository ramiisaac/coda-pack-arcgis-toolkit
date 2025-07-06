import * as coda from "@codahq/packs-sdk";

// Create schema for the average result
const AverageResultSchema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    group: {type: coda.ValueType.String, description: "The group value"},
    average: {type: coda.ValueType.Number, description: "The average value"},
  },
  displayProperty: "group",
  identity: {
    name: "AverageResult",
  },
});

export default AverageResultSchema;
