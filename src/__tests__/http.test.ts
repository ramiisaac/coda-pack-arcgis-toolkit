import { NetworkError } from '../utils/errors';
import { handleResponse, request, RequestOptions } from '../utils/http';

describe('HTTP Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('handleResponse', () => {
    it('should handle successful responses', async () => {
      const mockResponse = new Response(JSON.stringify({ data: 'test' }), {
        status: 200,
        statusText: 'OK'
      });

      await expect(handleResponse(mockResponse)).resolves.toBe(mockResponse);
    });

    it('should throw NetworkError for non-ok responses', async () => {
      const mockResponse = new Response('Not Found', {
        status: 404,
        statusText: 'Not Found'
      });

      await expect(handleResponse(mockResponse)).rejects.toThrow(NetworkError);
    });
  });

  describe('request', () => {
    it('should make successful requests', async () => {
      const mockResponse = new Response(JSON.stringify({ data: 'test' }), {
        status: 200,
        statusText: 'OK'
      });

      global.fetch = jest.fn().mockResolvedValue(mockResponse);

      const options: RequestOptions = {
        url: 'https://test.com',
        method: 'GET'
      };

      const response = await request(options);
      expect(response).toBeDefined();
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    it('should handle request timeouts', async () => {
      global.fetch = jest.fn().mockImplementation(() => new Promise(() => {}));

      const options: RequestOptions = {
        url: 'https://test.com',
        method: 'GET',
        timeout: 100
      };

      await expect(request(options)).rejects.toThrow('Request timed out');
    });
  });
}); 