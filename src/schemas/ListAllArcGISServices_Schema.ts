import * as coda from "@codahq/packs-sdk";

export const ListAllArcGISServices_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: {type: coda.ValueType.String, required: true},
    SERVICE_NAME: {type: coda.ValueType.String},
    SERVICE_TYPE: {type: coda.ValueType.String},
    SERVICE_URL: {type: coda.ValueType.String},
    DESCRIPTION: {type: coda.ValueType.String},
    VERSION: {type: coda.ValueType.String},
  },
  displayProperty: "SERVICE_NAME",
  idProperty: "id",
  featuredProperties: ["SERVICE_NAME", "SERVICE_TYPE", "SERVICE_URL"],
});
