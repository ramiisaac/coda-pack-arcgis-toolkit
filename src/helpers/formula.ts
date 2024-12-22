// src/helpers/formula.ts

import * as coda from '@codahq/packs-sdk';
import { ParamDefFromOptionsUnion, ParameterType } from '@codahq/packs-sdk';

declare function setTimeout(callback: () => void, ms: number): number;

/**
 * Create a parameter definition.
 */
export function makeParameter<T extends ParameterType>(
  type: T,
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<T>> = {},
): ParamDefFromOptionsUnion<T, coda.ParameterOptions<T>> {
  return coda.makeParameter({
    type,
    name,
    description,
    ...options,
  });
}

/**
 * Create a string parameter for formulas.
 */
export function makeStringParameter(
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<coda.ParameterType.String>> = {},
): ParamDefFromOptionsUnion<coda.ParameterType.String, coda.ParameterOptions<coda.ParameterType.String>> {
  return makeParameter(coda.ParameterType.String, name, description, options);
}

/**
 * Create a number parameter for formulas.
 */
export function makeNumberParameter(
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<coda.ParameterType.Number>> = {},
): ParamDefFromOptionsUnion<coda.ParameterType.Number, coda.ParameterOptions<coda.ParameterType.Number>> {
  return makeParameter(coda.ParameterType.Number, name, description, options);
}

/**
 * Create a boolean parameter for formulas.
 */
export function makeBooleanParameter(
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<coda.ParameterType.Boolean>> = {},
): ParamDefFromOptionsUnion<coda.ParameterType.Boolean, coda.ParameterOptions<coda.ParameterType.Boolean>> {
  return makeParameter(coda.ParameterType.Boolean, name, description, options);
}

/**
 * Create a date parameter for formulas.
 */
export function makeDateParameter(
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<coda.ParameterType.Date>> = {},
): ParamDefFromOptionsUnion<coda.ParameterType.Date, coda.ParameterOptions<coda.ParameterType.Date>> {
  return makeParameter(coda.ParameterType.Date, name, description, options);
}

/**
 * Create an image parameter for formulas.
 */
export function makeImageParameter(
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<coda.ParameterType.Image>> = {},
): ParamDefFromOptionsUnion<coda.ParameterType.Image, coda.ParameterOptions<coda.ParameterType.Image>> {
  return makeParameter(coda.ParameterType.Image, name, description, options);
}

/**
 * Create a file parameter for formulas.
 */
export function makeFileParameter(
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<coda.ParameterType.File>> = {},
): ParamDefFromOptionsUnion<coda.ParameterType.File, coda.ParameterOptions<coda.ParameterType.File>> {
  return makeParameter(coda.ParameterType.File, name, description, options);
}

/**
 * Create a string array parameter for formulas.
 */
export function makeStringArrayParameter(
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<coda.ParameterType.StringArray>> = {},
): ParamDefFromOptionsUnion<coda.ParameterType.StringArray, coda.ParameterOptions<coda.ParameterType.StringArray>> {
  return makeParameter(coda.ParameterType.StringArray, name, description, options);
}

/**
 * Create a number array parameter for formulas.
 */
export function makeNumberArrayParameter(
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<coda.ParameterType.NumberArray>> = {},
): ParamDefFromOptionsUnion<coda.ParameterType.NumberArray, coda.ParameterOptions<coda.ParameterType.NumberArray>> {
  return makeParameter(coda.ParameterType.NumberArray, name, description, options);
}

/**
 * Create a boolean array parameter for formulas.
 */
export function makeBooleanArrayParameter(
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<coda.ParameterType.BooleanArray>> = {},
): ParamDefFromOptionsUnion<coda.ParameterType.BooleanArray, coda.ParameterOptions<coda.ParameterType.BooleanArray>> {
  return makeParameter(coda.ParameterType.BooleanArray, name, description, options);
}

/**
 * Create a date array parameter for formulas.
 */
export function makeDateArrayParameter(
  name: string,
  description: string,
  options: Partial<coda.ParameterOptions<coda.ParameterType.DateArray>> = {},
): ParamDefFromOptionsUnion<coda.ParameterType.DateArray, coda.ParameterOptions<coda.ParameterType.DateArray>> {
  return makeParameter(coda.ParameterType.DateArray, name, description, options);
}

/**
 * Create a standardized formula result containing the result and optional error.
 */
interface FormulaResult<T> {
  result: T;
  error?: string;
}

export function makeFormulaResult<T>(result: T, error?: string): FormulaResult<T> {
  return {
    result,
    error,
  };
}

/**
 * Create a formula with rate limiting capabilities.
 */
export function makeRateLimitedFormula<
  ParamDefsT extends coda.ParamDefs,
  ResultT extends coda.ValueType,
  SchemaT extends coda.Schema = coda.Schema,
>(
  definition: coda.PackFormulaDef<ParamDefsT, ResultT, coda.ExecutionContext>,
  rateLimitMs: number,
): coda.PackFormulaDef<ParamDefsT, ResultT, coda.ExecutionContext> {
  let lastExecutionTime = 0;

  return {
    ...definition,
    execute: async function (params: coda.ParamValues<ParamDefsT>, context: coda.ExecutionContext): Promise<ResultT> {
      const timeSinceLastExecution = Date.now() - lastExecutionTime;
      if (timeSinceLastExecution < rateLimitMs) {
        await new Promise<void>(resolve => {
          setTimeout(resolve, rateLimitMs - timeSinceLastExecution);
        });
      }

      lastExecutionTime = Date.now();
      return definition.execute(params, context);
    },
  };
}

/**
 * Create a formula with caching capabilities.
 */
export function makeCachedFormula<
  ParamDefsT extends coda.ParamDefs,
  ResultT extends coda.ValueType,
  SchemaT extends coda.Schema = coda.Schema,
>(
  definition: coda.PackFormulaDef<ParamDefsT, ResultT, coda.ExecutionContext>,
  cacheTtlSecs: number,
): coda.PackFormulaDef<ParamDefsT, ResultT, coda.ExecutionContext> {
  return {
    ...definition,
    cacheTtlSecs,
  };
}

/**
 * Create a formula with a connection requirement.
 */
export function makeFormula<P extends coda.ParamDefs, R extends coda.Schema>({
  definition,
  connectionRequirement = coda.ConnectionRequirement.Required,
}: {
  definition: Omit<coda.ObjectFormulaDef<P, R>, 'resultType' | 'schema'> & { resultType: coda.ValueType; schema: R };
  connectionRequirement?: coda.ConnectionRequirement;
}): coda.Formula {
  return coda.makeFormula({
    ...definition,
    connectionRequirement,
  } as any);
}
