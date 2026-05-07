import fetch from 'cross-fetch';
import { NetworkError } from './errors';

export interface RequestOptions {
  url: string;
  method: string;
  headers?: Record<string, string>;
  body?: unknown;
  timeout?: number;
}

const defaultOptions: Partial<RequestOptions> = {
  timeout: 30000,
};

export async function handleResponse(response: Response): Promise<unknown> {
  if (!response.ok) {
    throw new NetworkError(response.statusText, { status: response.status, body: await response.text() });
  }
  return response.json();
}

export async function request(options: RequestOptions): Promise<unknown> {
  const opts = { ...defaultOptions, ...options };
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), opts.timeout);

  try {
    const response = await fetch(opts.url, {
      method: opts.method,
      headers: opts.headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    return handleResponse(response);
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && (error.name === 'AbortError' || error.message === 'AbortError')) {
      throw new Error('Request timed out');
    }
    throw error;
  }
} 