import { jest } from '@jest/globals';
import { Headers } from 'cross-fetch';
import { NetworkError } from '../utils/errors';
import { handleResponse, request, RequestOptions } from '../utils/http';

type ResponseType = 'basic' | 'cors' | 'default' | 'error' | 'opaque' | 'opaqueredirect';

// Create a mock Response class that implements the minimum required properties
class MockResponse {
  readonly ok: boolean;
  readonly status: number;
  readonly statusText: string;
  readonly headers: Headers;
  readonly redirected: boolean;
  readonly type: ResponseType;
  readonly url: string;
  private readonly bodyContent: string;

  constructor(body: string | object, init?: { status?: number; statusText?: string; headers?: Record<string, string> }) {
    this.ok = init?.status === undefined ? true : init.status >= 200 && init.status < 300;
    this.status = init?.status || 200;
    this.statusText = init?.statusText || 'OK';
    this.headers = new Headers(init?.headers || {});
    this.redirected = false;
    this.type = 'default';
    this.url = '';
    this.bodyContent = typeof body === 'string' ? body : JSON.stringify(body);
  }

  async json(): Promise<any> {
    return JSON.parse(this.bodyContent);
  }

  async text(): Promise<string> {
    return this.bodyContent;
  }
}

// Create a mock Headers class
class MockHeaders {
  private headers = new Map<string, string>();

  constructor(init?: Record<string, string>) {
    if (init) {
      Object.entries(init).forEach(([key, value]) => this.headers.set(key, value));
    }
  }

  append(key: string, value: string): void {
    this.headers.set(key, value);
  }

  delete(key: string): void {
    this.headers.delete(key);
  }

  get(key: string): string | null {
    return this.headers.get(key) || null;
  }

  has(key: string): boolean {
    return this.headers.has(key);
  }

  set(key: string, value: string): void {
    this.headers.set(key, value);
  }

  forEach(callback: (value: string, key: string) => void): void {
    this.headers.forEach(callback);
  }
}

// Mock cross-fetch
jest.mock('cross-fetch', () => {
  return {
    Response: jest.fn((body: any, init?: any) => new MockResponse(
      typeof body === 'string' ? body : JSON.stringify(body),
      init
    )),
    fetch: jest.fn(),
    Headers: jest.fn().mockImplementation((init?: any) => new MockHeaders(init))
  };
});

const mockedFetch = jest.mocked(fetch);

describe('HTTP Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('handleResponse', () => {
    it('should handle successful responses', async () => {
      const mockResponse = new MockResponse({ data: 'test' });

      const result = await handleResponse(mockResponse as unknown as Response);
      expect(result).toEqual({ data: 'test' });
    });

    it('should throw NetworkError for non-ok responses', async () => {
      const mockResponse = new MockResponse('Not Found', {
        status: 404,
        statusText: 'Not Found'
      });

      await expect(handleResponse(mockResponse as unknown as Response)).rejects.toThrow(NetworkError);
    });
  });

  describe('request', () => {
    it('should make successful requests', async () => {
      const mockResponse = new MockResponse({ data: 'test' });
      mockedFetch.mockResolvedValue(mockResponse as unknown as Response);

      const options: RequestOptions = {
        url: 'https://test.com',
        method: 'GET'
      };

      const result = await request(options);
      expect(result).toEqual({ data: 'test' });
    });

    it('should handle request timeouts', async () => {
      jest.useFakeTimers();

      // Mock fetch to never resolve
      mockedFetch.mockImplementation(() => new Promise(() => {}));

      const options: RequestOptions = {
        url: 'https://test.com',
        method: 'GET',
        timeout: 1000
      };

      const requestPromise = request(options);
      
      // Fast-forward time
      jest.advanceTimersByTime(1500);

      await expect(requestPromise).rejects.toThrow('Request timed out');

      jest.useRealTimers();
    }, 10000); // Increase timeout to avoid test timeouts
  });
}); 