import * as coda from "@codahq/packs-sdk";

export const InspectService_Schema = coda.makeObjectSchema({
  properties: {
    NAME: {type: coda.ValueType.String},
    TYPE: {type: coda.ValueType.String},
    DESCRIPTION: {type: coda.ValueType.String},
    FIELDS: {
      type: coda.ValueType.Array,
      items: coda.makeObjectSchema({
        properties: {
          NAME: {type: coda.ValueType.String},
          TYPE: {type: coda.ValueType.String},
          ALIAS: {type: coda.ValueType.String},
          NULLABLE: {type: coda.ValueType.Boolean},
          EDITABLE: {type: coda.ValueType.Boolean},
        },
      }),
    },
    CAPABILITIES: {
      type: coda.ValueType.Array,
      items: {type: coda.ValueType.String},
    },
    MAX_RECORD_COUNT: {type: coda.ValueType.Number},
    SUPPORTED_QUERIES: {
      type: coda.ValueType.Array,
      items: {type: coda.ValueType.String},
    },
  },
  displayProperty: "NAME",
});
