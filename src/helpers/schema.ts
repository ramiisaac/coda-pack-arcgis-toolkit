import * as coda from "@codahq/packs-sdk";

/**
 * Creates a basic object schema with the given properties.
 */
export function makeObjectSchema<
  K extends string = string,
  L extends string = string,
>(
  properties: coda.ObjectSchemaProperties,
  options: Partial<coda.ObjectSchemaDefinition<K, L>> = {},
): coda.ObjectSchema<K, L> {
  return coda.makeObjectSchema({
    ...options,
    type: coda.ValueType.Object,
    properties: properties,
  } as any);
}

/**
 * Creates a reference schema from an object schema.
 */
export function makeReferenceSchema<
  K extends string = string,
  L extends string = string,
>(schema: coda.ObjectSchema<K, L>, name: string): coda.Schema {
  if (!name) {
    throw new Error("Reference schema requires a name property");
  }

  return coda.makeObjectSchema({
    ...schema,
    codaType: coda.ValueHintType.Reference,
    identity: {
      name: name,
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
  if (!options?.length) {
    throw new Error("Select list requires at least one option");
  }

  let schemaType =
    typeof options[0].value === "number"
      ? coda.ValueType.Number
      : coda.ValueType.String;

  return {
    type: schemaType,
    codaType: coda.ValueHintType.SelectList,
    options: options,
    allowNewValues: allowNewValues,
    ...schemaOptions,
  } as any;
}

// Removed the interface and use the schema instead
// interface ParcelAttributes {
//   PARCEL_ID: string;
//   ADDRESS: string;
//   VALUE: number;
//   ACRES: number;
//   ZONING: string;
//   SALE_DATE: string;
// }

// interface ParcelCardResult {
//   name: string;
//   description: string;
//   address: string;
//   value: number;
//   acres: number;
//   zoning: string;
//   saleDate: string;
//   url: string;
// }

// Define the schema for the parcel card
// const ParcelSchema = coda.makeObjectSchema({
//   properties: {
//     name: { type: coda.ValueType.String },
//     description: { type: coda.ValueType.String },
//     address: { type: coda.ValueType.String },
//     value: { type: coda.ValueType.Number },
//     acres: { type: coda.ValueType.Number },
//     zoning: { type: coda.ValueType.String },
//     saleDate: { type: coda.ValueType.String },
//     url: { type: coda.ValueType.String },
//   },
// });
