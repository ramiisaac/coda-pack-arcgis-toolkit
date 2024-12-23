import fetch from 'cross-fetch';

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  metadata?: {
    version?: string;
    serviceType?: string;
    description?: string;
  };
}

export async function validateArcGisEndpoint(
  url: string, 
  timeout: number = 5000
): Promise<ValidationResult> {
  try {
    // Clean up the URL
    const cleanUrl = url.trim().replace(/\/$/, '');
    
    // Validate URL format
    try {
      new URL(cleanUrl);
    } catch {
      return {
        isValid: false,
        error: 'Invalid URL format'
      };
    }

    // Check if URL matches ArcGIS REST pattern
    if (!cleanUrl.match(/\/(?:arcgis|server|gis)\/rest\/services\/?$/i)) {
      return {
        isValid: false,
        error: 'URL does not match ArcGIS REST services pattern'
      };
    }

    // Try to fetch the endpoint info
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(`${cleanUrl}?f=json`, {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'ArcGISInspector/1.0'
        }
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        return {
          isValid: false,
          error: `HTTP error: ${response.status} ${response.statusText}`
        };
      }

      const data = await response.json();

      // Validate response structure
      if (!data || typeof data !== 'object') {
        return {
          isValid: false,
          error: 'Invalid response format'
        };
      }

      // Check for ArcGIS specific fields
      if (!data.currentVersion && !data.services) {
        return {
          isValid: false,
          error: 'Not a valid ArcGIS REST endpoint'
        };
      }

      return {
        isValid: true,
        metadata: {
          version: data.currentVersion?.toString(),
          serviceType: data.serviceType || 'Directory',
          description: data.description || undefined
        }
      };
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return {
          isValid: false,
          error: 'Request timed out'
        };
      }
      throw error;
    }
  } catch (error) {
    return {
      isValid: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
  }
}

export function isValidArcGisUrl(url: string): boolean {
  try {
    const parsedUrl = new URL(url);
    return (
      (parsedUrl.hostname.includes('arcgis') || parsedUrl.hostname.includes('gis')) &&
      parsedUrl.pathname.includes('/rest/services') &&
      !parsedUrl.hostname.includes('google') &&
      !parsedUrl.hostname.includes('search')
    );
  } catch {
    return false;
  }
} 