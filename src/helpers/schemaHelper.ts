import * as coda from "@codahq/packs-sdk";

export function generateResultType<TSchema extends coda.Schema>(
  schema: TSchema,
): TSchema {
  return schema;
}
