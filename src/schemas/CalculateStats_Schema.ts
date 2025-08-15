import * as coda from "@codahq/packs-sdk";

export const CalculateStats_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: {type: coda.ValueType.String, required: true},
    AVERAGE: {type: coda.ValueType.Number},
    MINIMUM: {type: coda.ValueType.Number},
    MAXIMUM: {type: coda.ValueType.Number},
    TOTAL: {type: coda.ValueType.Number},
    GROUP_STATS: {
      type: coda.ValueType.Array,
      items: coda.makeObjectSchema({
        type: coda.ValueType.Object,
        properties: {
          GROUP: {type: coda.ValueType.String},
          AVERAGE: {type: coda.ValueType.Number},
          MINIMUM: {type: coda.ValueType.Number},
          MAXIMUM: {type: coda.ValueType.Number},
          TOTAL: {type: coda.ValueType.Number},
        },
        displayProperty: "GROUP",
        idProperty: "GROUP",
      }),
    },
  },
  displayProperty: "AVERAGE",
  idProperty: "id",
  featuredProperties: ["AVERAGE", "MINIMUM", "MAXIMUM", "TOTAL"],
});
