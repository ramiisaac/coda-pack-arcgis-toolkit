import * as coda from "@codahq/packs-sdk";

import {ApiError} from "../errors/ApiError";
import {BaseError} from "../errors/BaseError";
import {ValidationError} from "../errors/ValidationError";
import {extractArcGisError, errorMessage} from "../types/arcgisRest";
import {ErrorHandler} from "../types/schemas";

/**
 * Translate an unknown ArcGIS-shaped error (either a caught exception or a
 * parsed response envelope) into a UserVisibleError.
 */
export function handleArcGISError(error: unknown): never {
  const arcgisError = extractArcGisError(error);
  if (arcgisError) {
    throw new coda.UserVisibleError(
      `ArcGIS Error ${arcgisError.code}: ${arcgisError.message}`,
    );
  }
  throw new coda.UserVisibleError(`Error: ${errorMessage(error)}`);
}

export class CodaErrorHandler implements ErrorHandler {
  handleError(_error: unknown): never {
    throw new Error("Method not implemented.");
  }
  handle(error: unknown): never {
    if (error instanceof BaseError) {
      throw error;
    }

    if (error instanceof Error) {
      if (
        error.name === "ValidationError" ||
        error.message.includes("validation")
      ) {
        throw new ValidationError(error.message);
      }

      if (
        error.name === "ApiError" ||
        error.message.includes("API") ||
        error.message.includes("HTTP")
      ) {
        throw new ApiError(error.message);
      }

      throw new BaseError(error.message);
    }

    if (typeof error === "string") {
      if (error.toLowerCase().includes("validation")) {
        throw new ValidationError(error);
      }

      if (
        error.toLowerCase().includes("api") ||
        error.toLowerCase().includes("http")
      ) {
        throw new ApiError(error);
      }

      throw new BaseError(error);
    }

    throw new BaseError("An unexpected error occurred");
  }

  static formatError(error: unknown): string {
    if (error instanceof BaseError) {
      return `${error.name}: ${error.message}`;
    }

    if (error instanceof Error) {
      return error.message;
    }

    if (typeof error === "string") {
      return error;
    }

    return "An unexpected error occurred";
  }

  static isValidationError(error: unknown): error is ValidationError {
    return error instanceof ValidationError;
  }

  static isApiError(error: unknown): error is ApiError {
    return error instanceof ApiError;
  }

  static isBaseError(error: unknown): error is BaseError {
    return error instanceof BaseError;
  }
}
