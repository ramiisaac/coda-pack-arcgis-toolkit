import * as coda from "@codahq/packs-sdk";

export const FeatureSchema = coda.makeObjectSchema({
  properties: {
    objectId: {type: coda.ValueType.Number},
    attributes: {
      type: coda.ValueType.Object,
      properties: {},
      allowExtra: true,
    },
  },
  displayProperty: "objectId",
});
