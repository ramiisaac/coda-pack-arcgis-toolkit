import * as coda from "@codahq/packs-sdk";

export const SalesHistory_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: {type: coda.ValueType.String, required: true},
    name: {type: coda.ValueType.String},
    description: {type: coda.ValueType.String},
    saleCount: {type: coda.ValueType.Number},
    latestPrice: {type: coda.ValueType.Number},
    latestDate: {type: coda.ValueType.String},
    url: {type: coda.ValueType.String},
  },
  displayProperty: "name",
  idProperty: "id",
  featuredProperties: ["name", "saleCount", "latestPrice"],
});

export type SalesHistoryResult = coda.SchemaType<typeof SalesHistory_Schema>;
