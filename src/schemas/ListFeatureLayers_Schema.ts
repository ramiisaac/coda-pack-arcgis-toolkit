import * as coda from "@codahq/packs-sdk";

export const ListFeatureLayers_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: {type: coda.ValueType.String, required: true},
    LAYER_ID: {type: coda.ValueType.Number},
    LAYER_NAME: {type: coda.ValueType.String},
    DESCRIPTION: {type: coda.ValueType.String},
    GEOMETRY_TYPE: {type: coda.ValueType.String},
    HAS_Z: {type: coda.ValueType.Boolean},
    HAS_M: {type: coda.ValueType.Boolean},
  },
  displayProperty: "LAYER_NAME",
  idProperty: "id",
  featuredProperties: ["LAYER_NAME", "LAYER_ID", "GEOMETRY_TYPE"],
});
