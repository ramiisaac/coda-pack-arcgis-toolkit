import * as coda from "@codahq/packs-sdk";

export const ListAllArcGISServices_Schema = coda.makeObjectSchema({
  properties: {
    SERVICE_NAME: {type: coda.ValueType.String},
    SERVICE_TYPE: {type: coda.ValueType.String},
    SERVICE_URL: {type: coda.ValueType.String},
    DESCRIPTION: {type: coda.ValueType.String},
    VERSION: {type: coda.ValueType.String},
  },
  displayProperty: "SERVICE_NAME",
});
