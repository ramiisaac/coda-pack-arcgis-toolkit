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

  async fetch<T>(url: string, options?: coda.FetchRequest): Promise<T> {
    const request: coda.FetchRequest = {
      method: options?.method ?? "GET",
      ...options,
      url: options?.url ?? url,
    };

    try {
      const response = await this.context.fetcher.fetch(request);

      if (response.status >= 400) {
        const body = response.body;
        switch (response.status) {
          case 400:
            throw new ApiBadRequestError("Bad Request", body);
          case 401:
            throw new ApiUnauthorizedError("Unauthorized", body);
          case 403:
            throw new ApiForbiddenError("Forbidden", body);
          case 404:
            throw new ApiNotFoundError("Not Found", body);
          case 500:
            throw new ApiInternalServerError("Internal Server Error", body);
          default:
            throw new ApiError(
              "An unexpected error occurred",
              response.status,
              body,
            );
        }
      }

      return response.body as T;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError("Network error or invalid response", undefined, error);
    }
  }
}
