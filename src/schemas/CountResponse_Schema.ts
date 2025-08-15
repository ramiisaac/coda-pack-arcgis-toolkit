import * as coda from "@codahq/packs-sdk";

export const CountResponse_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    count: {type: coda.ValueType.Number},
  },
  displayProperty: "count",
  idProperty: "count",
});

export type CountResponse = coda.SchemaType<typeof CountResponse_Schema>;
