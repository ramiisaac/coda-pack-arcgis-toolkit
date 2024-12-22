import * as coda from '@codahq/packs-sdk';
import { ApiError } from '../errors/ApiError';
import { ApiClient } from '../types/common';
import { CodaErrorHandler } from './errorHandler';

export class CodaApiClient implements ApiClient {
  constructor(private readonly context: coda.ExecutionContext) {}

  async fetch<T>(
    url: string,
    options: coda.FetchRequest = {
      method: 'GET',
      url: url,
    },
  ): Promise<T> {
    try {
      const response = await this.context.fetcher.fetch({
        method: options.method || 'GET',
        url: options.url,
        headers: options.headers,
        body: options.body,
        form: options.form,
        cacheTtlSecs: options.cacheTtlSecs || 300,
      });

      if (!response.status || response.status < 200 || response.status >= 300) {
        throw new ApiError(`API request failed with status ${response.status}`, response.status, response.body);
      }

      return response.body as T;
    } catch (error) {
      const errorHandler = new CodaErrorHandler();
      errorHandler.handle(error);
    }
    return undefined as T;
  }
}
