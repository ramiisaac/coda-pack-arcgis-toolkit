import * as coda from "@codahq/packs-sdk";

export const IncrementalServiceFeatures_Schema = coda.makeSchema({
  type: coda.ValueType.Array,
  items: coda.makeObjectSchema({
    type: coda.ValueType.Object,
    properties: {
      id: {type: coda.ValueType.String, required: true},
      OBJECTID: {type: coda.ValueType.Number},
      ATTRIBUTES: {type: coda.ValueType.String},
      UPDATED: {type: coda.ValueType.String},
    },
    displayProperty: "OBJECTID",
    idProperty: "id",
    featuredProperties: ["OBJECTID", "UPDATED"],
  }),
});
