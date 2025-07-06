import { jest } from '@jest/globals';
import fetch from 'cross-fetch';
import { isValidArcGisUrl, validateArcGisEndpoint } from '../utils/validation';

// Mock cross-fetch
jest.mock('cross-fetch', () => {
  return jest.fn();
});

const mockedFetch = fetch as jest.MockedFunction<typeof fetch>;

describe('Validation Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('isValidArcGisUrl', () => {
    it('should validate a valid ArcGIS URL', () => {
      expect(isValidArcGisUrl('https://services.arcgis.com/rest/services')).toBe(true);
      expect(isValidArcGisUrl('https://services1.arcgisonline.com/rest/services')).toBe(true);
      expect(isValidArcGisUrl('https://test.com/arcgis/rest/services')).toBe(true);
      expect(isValidArcGisUrl('https://test.com/gis/rest/services')).toBe(true);
    });

    it('should invalidate an invalid ArcGIS URL', () => {
      expect(isValidArcGisUrl('not-a-url')).toBe(false);
      expect(isValidArcGisUrl('https://test.com/not-arcgis')).toBe(false);
      expect(isValidArcGisUrl('https://test.com/arcgis/services')).toBe(false);
      expect(isValidArcGisUrl('https://test.com/arcgis/rest/not-services')).toBe(false);
    });
  });

  describe('validateArcGisEndpoint', () => {
    it('should validate a valid ArcGIS endpoint', async () => {
      mockedFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ currentVersion: 10.71 })
      } as any);

      const result = await validateArcGisEndpoint('https://test.com/arcgis/rest/services');
      expect(result.isValid).toBe(true);
      expect(result.metadata).toBeDefined();
      if (result.metadata) {
        expect(result.metadata.version).toBe('10.71');
      }
    });

    it('should invalidate an invalid ArcGIS endpoint', async () => {
      mockedFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ error: 'Invalid endpoint' })
      } as any);

      const result = await validateArcGisEndpoint('https://test.com/arcgis/rest/services');
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });

    it('should invalidate an endpoint with a bad response', async () => {
      mockedFetch.mockResolvedValue({
        ok: false,
        status: 404,
        statusText: 'Not Found'
      } as any);

      const result = await validateArcGisEndpoint('https://test.com/arcgis/rest/services');
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });

    it('should invalidate an endpoint with an invalid URL format', async () => {
      const result = await validateArcGisEndpoint('not-a-url');
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });

    it('should invalidate an endpoint that does not match the ArcGIS pattern', async () => {
      const result = await validateArcGisEndpoint('https://test.com/not-arcgis');
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });

    it('should handle a request timeout', async () => {
      jest.useFakeTimers();
      mockedFetch.mockImplementation(() => new Promise(() => {}));

      const validatePromise = validateArcGisEndpoint('https://test.com/arcgis/rest/services', 1);
      
      // Fast-forward time
      jest.advanceTimersByTime(1500);

      const result = await validatePromise;
      expect(result.isValid).toBe(false);
      expect(result.error).toMatch(/timeout/i);

      jest.useRealTimers();
    }, 10000);

    it('should handle a fetch error', async () => {
      mockedFetch.mockRejectedValue(new Error('Network error'));

      const result = await validateArcGisEndpoint('https://test.com/arcgis/rest/services');
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });
  });
}); 