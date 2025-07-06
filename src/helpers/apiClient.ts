import * as coda from "@codahq/packs-sdk";
import {
  ApiBadRequestError,
  ApiError,
  ApiForbiddenError,
  ApiInternalServerError,
  ApiNotFoundError,
  ApiUnauthorizedError,
} from "../errors/ApiError";
import {ApiClient} from "../types/schemas";

export class CodaApiClient implements ApiClient {
  constructor(private readonly context: coda.ExecutionContext) {}

  async fetch<T>(url: string, options: RequestInit): Promise<T> {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        switch (response.status) {
          case 400:
            throw new ApiBadRequestError("Bad Request", await response.json());
          case 401:
            throw new ApiUnauthorizedError(
              "Unauthorized",
              await response.json(),
            );
          case 403:
            throw new ApiForbiddenError("Forbidden", await response.json());
          case 404:
            throw new ApiNotFoundError("Not Found", await response.json());
          case 500:
            throw new ApiInternalServerError(
              "Internal Server Error",
              await response.json(),
            );
          // ... handle other status codes as needed ...
          default:
            throw new ApiError(
              "An unexpected error occurred",
              response.status,
              await response.json(),
            );
        }
      }
      return response.json() as Promise<T>;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        "Network error or invalid JSON response",
        undefined,
        error,
      );
    }
  }
}
