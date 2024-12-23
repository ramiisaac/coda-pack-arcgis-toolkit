import fetch from 'cross-fetch';
import { NetworkError } from './errors';

interface RequestOptions {
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  cache?: boolean;
  cacheTime?: number;
}

const DEFAULT_OPTIONS: Required<RequestOptions> = {
  timeout: 15000,
  retries: 3,
  retryDelay: 1000,
  cache: true,
  cacheTime: 5 * 60 * 1000, // 5 minutes
};

class Cache {
  private cache: Map<string, { data: unknown; timestamp: number }> = new Map();

  set(key: string, value: unknown, ttl: number): void {
    this.cache.set(key, {
      data: value,
      timestamp: Date.now() + ttl,
    });
  }

  get(key: string): unknown | null {
    const item = this.cache.get(key);
    if (!item) return null;
    if (Date.now() > item.timestamp) {
      this.cache.delete(key);
      return null;
    }
    return item.data;
  }

  clear(): void {
    this.cache.clear();
  }
}

const cache = new Cache();

async function handleResponse(response: Response): Promise<unknown> {
  if (!response.ok) {
    throw new NetworkError(
      `HTTP ${response.status}: ${response.statusText}`,
      response.status,
      await response.text()
    );
  }
  return response.json();
}

async function fetchWithTimeout(url: string, timeout: number): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === 'AbortError') {
      throw new NetworkError(`Request timeout after ${timeout}ms`, 408);
    }
    throw error;
  }
}

export async function request<T>(
  url: string,
  options: RequestOptions = {}
): Promise<T> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  const cacheKey = url;

  // Check cache
  if (opts.cache) {
    const cached = cache.get(cacheKey);
    if (cached) return cached as T;
  }

  let lastError: Error | null = null;
  for (let i = 0; i <= opts.retries; i++) {
    try {
      const response = await fetchWithTimeout(url, opts.timeout);
      const data = await handleResponse(response);

      // Cache successful response
      if (opts.cache) {
        cache.set(cacheKey, data, opts.cacheTime);
      }

      return data as T;
    } catch (error) {
      lastError = error as Error;
      if (i < opts.retries) {
        await new Promise(resolve => setTimeout(resolve, opts.retryDelay));
      }
    }
  }

  throw lastError;
}

export function clearCache(): void {
  cache.clear();
} 