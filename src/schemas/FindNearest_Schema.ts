import * as coda from "@codahq/packs-sdk";

export const FindNearest_Schema = coda.makeObjectSchema({
  properties: {
    PARCEL_ID: {type: coda.ValueType.String},
    ADDRESS: {type: coda.ValueType.String},
    OWNER: {type: coda.ValueType.String},
    VALUE: {type: coda.ValueType.Number},
    ACRES: {type: coda.ValueType.Number},
    ZONING: {type: coda.ValueType.String},
    SALE_DATE: {type: coda.ValueType.String},
    URL: {type: coda.ValueType.String},
  },
});
