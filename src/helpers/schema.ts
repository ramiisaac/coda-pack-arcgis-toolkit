import * as coda from "@codahq/packs-sdk";

type ObjectSchemaOptions<
  K extends string = string,
  L extends string = string,
> = Omit<coda.ObjectSchemaDefinition<K, L>, "type" | "properties">;

/**
 * Strip runtime-only fields from a normalized schema so it can safely be reused
 * as input to `coda.makeObjectSchema()` under SDK 1.13.x.
 */
function toSchemaDefinition<
  K extends string = string,
  L extends string = string,
>(
  schema: coda.ObjectSchema<K, L> | coda.ObjectSchemaDefinition<K, L>,
): coda.ObjectSchemaDefinition<K, L> {
  let {__packId: _packId, ...definition} = schema as coda.ObjectSchema<K, L> & {
    __packId?: number;
  };

  return definition;
}

/**
 * Creates a basic object schema with the given properties.
 */
export function makeObjectSchema<
  K extends string = string,
  L extends string = string,
>(
  properties: coda.ObjectSchemaDefinition<K, L>["properties"],
  options: Partial<ObjectSchemaOptions<K, L>> = {},
): coda.ObjectSchema<K, L> {
  return coda.makeObjectSchema({
    type: coda.ValueType.Object,
    properties,
    ...options,
  });
}

/**
 * Creates a reference schema from an object schema.
 */
export function makeReferenceSchema<
  K extends string = string,
  L extends string = string,
>(
  schema: coda.ObjectSchema<K, L> | coda.ObjectSchemaDefinition<K, L>,
  name: string,
): coda.ObjectSchema<K, L> {
  if (!name) {
    throw new Error("Reference schema requires a name property");
  }

  let baseSchema = toSchemaDefinition(schema);

  return coda.makeObjectSchema({
    ...baseSchema,
    codaType: coda.ValueHintType.Reference,
    identity: {
      name,
    },
  });
}

/**
 * Create a string schema with optional properties.
 */
export function makeStringSchema(
  options: Partial<coda.StringSchema> = {},
): coda.StringSchema {
  return {
    type: coda.ValueType.String,
    ...options,
  } as coda.StringSchema;
}

/**
 * Create a number schema with optional properties.
 */
export function makeNumberSchema(
  options: Partial<coda.NumberSchema> = {},
): coda.NumberSchema {
  return {
    type: coda.ValueType.Number,
    ...options,
  } as coda.NumberSchema;
}

/**
 * Create a date schema with optional properties.
 */
export function makeDateSchema(
  options: Partial<coda.StringSchema> = {},
): coda.StringSchema {
  return {
    type: coda.ValueType.String,
    codaType: coda.ValueHintType.Date,
    ...options,
  } as coda.StringSchema;
}

/**
 * Create a time schema with optional properties.
 */
export function makeTimeSchema(
  options: Partial<coda.StringSchema> = {},
): coda.StringSchema {
  return {
    type: coda.ValueType.String,
    codaType: coda.ValueHintType.Time,
    ...options,
  } as coda.StringSchema;
}

/**
 * Create a date time schema with optional properties.
 */
export function makeDateTimeSchema(
  options: Partial<coda.StringSchema> = {},
): coda.StringSchema {
  return {
    type: coda.ValueType.String,
    codaType: coda.ValueHintType.DateTime,
    ...options,
  } as coda.StringSchema;
}

/**
 * Create an image schema with optional properties.
 */
export function makeImageSchema(
  options: Partial<coda.StringSchema> = {},
): coda.StringSchema {
  return {
    type: coda.ValueType.String,
    codaType: coda.ValueHintType.ImageReference,
    ...options,
  } as coda.StringSchema;
}

/**
 * Create a scale schema with validation.
 */
export function makeScaleSchema(
  min: number,
  max: number,
  options: Partial<coda.NumberSchema> = {},
): coda.NumberSchema {
  if (min >= max) {
    throw new Error("Scale minimum must be less than maximum");
  }

  return {
    type: coda.ValueType.Number,
    codaType: coda.ValueHintType.Scale,
    minimum: min,
    maximum: max,
    ...options,
  } as coda.NumberSchema;
}

/**
 * Create a toggle schema with optional properties.
 */
export function makeToggleSchema(
  options: Partial<coda.BooleanSchema> = {},
): coda.BooleanSchema {
  return {
    type: coda.ValueType.Boolean,
    codaType: coda.ValueHintType.Toggle,
    ...options,
  } as coda.BooleanSchema;
}

/**
 * Create a select list schema with improved type safety.
 */
export function makeSelectListSchema<T extends string | number>(
  options: Array<{
    display: string;
    value: T;
  }>,
  allowNewValues: boolean = false,
  schemaOptions: Partial<
    T extends number ? coda.NumberSchema : coda.StringSchema
  > = {},
): T extends number ? coda.NumberSchema : coda.StringSchema {
  if (!options.length) {
    throw new Error("Select list requires at least one option");
  }

  const schemaType =
    typeof options[0].value === "number"
      ? coda.ValueType.Number
      : coda.ValueType.String;

  const schema = {
    type: schemaType,
    codaType: coda.ValueHintType.SelectList,
    options,
    allowNewValues,
    ...schemaOptions,
  } as unknown;
  return schema as T extends number ? coda.NumberSchema : coda.StringSchema;
}
