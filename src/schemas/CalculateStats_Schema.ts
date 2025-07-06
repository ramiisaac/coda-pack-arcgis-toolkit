import * as coda from "@codahq/packs-sdk";

export const CalculateStats_Schema = coda.makeObjectSchema({
  properties: {
    AVERAGE: {type: coda.ValueType.Number},
    MINIMUM: {type: coda.ValueType.Number},
    MAXIMUM: {type: coda.ValueType.Number},
    TOTAL: {type: coda.ValueType.Number},
    GROUP_STATS: {
      type: coda.ValueType.Array,
      items: coda.makeObjectSchema({
        properties: {
          GROUP: {type: coda.ValueType.String},
          AVERAGE: {type: coda.ValueType.Number},
          MINIMUM: {type: coda.ValueType.Number},
          MAXIMUM: {type: coda.ValueType.Number},
          TOTAL: {type: coda.ValueType.Number},
        },
      }),
    },
  },
});
