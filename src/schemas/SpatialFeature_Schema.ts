import * as coda from "@codahq/packs-sdk";

export const SpatialFeature_Schema = coda.makeObjectSchema({
  properties: {
    OBJECTID: {type: coda.ValueType.Number},
    DISTANCE: {type: coda.ValueType.Number},
    ATTRIBUTES: {type: coda.ValueType.Object, properties: {}},
    GEOMETRY: {type: coda.ValueType.Object, properties: {}},
  },
});

export type SpatialFeature = coda.SchemaType<typeof SpatialFeature_Schema>;
