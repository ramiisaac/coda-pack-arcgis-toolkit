import * as coda from "@codahq/packs-sdk";

export const LookupParcels_Schema = coda.makeSchema({
  type: coda.ValueType.Array,
  items: coda.makeObjectSchema({
    type: coda.ValueType.Object,
    properties: {
      id: {type: coda.ValueType.String, required: true},
      PARCEL_ID: {type: coda.ValueType.String},
      APN: {type: coda.ValueType.String},
      ADDRESS: {type: coda.ValueType.String},
      VALUE: {type: coda.ValueType.Number},
      ACRES: {type: coda.ValueType.Number},
      ZONING: {type: coda.ValueType.String},
    },
    displayProperty: "PARCEL_ID",
    idProperty: "id",
    featuredProperties: ["PARCEL_ID", "APN", "ADDRESS", "VALUE"],
  }),
});
