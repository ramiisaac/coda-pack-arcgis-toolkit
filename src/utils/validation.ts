import { ErrorCodes, InspectorError } from '../errors/ApiError';
import { request } from '../helpers/apiClient';

const ARCGIS_URL_PATTERNS = [
  /^https?:\/\/.*?\.arcgis\.com\/rest\/services/i,
  /^https?:\/\/.*?\.arcgisonline\.com\/rest\/services/i,
  /^https?:\/\/.*?\/arcgis\/rest\/services/i,
  /^https?:\/\/.*?\/gis\/rest\/services/i
];

export function isValidArcGisUrl(url: string): boolean {
  if (!url) return false;
  try {
    new URL(url);
    return ARCGIS_URL_PATTERNS.some(pattern => pattern.test(url));
  } catch {
    return false;
  }
}

export async function validateArcGisEndpoint(url: string): Promise<boolean> {
  if (!isValidArcGisUrl(url)) {
    return false;
  }

  try {
    const response = await request({
      url: `${url}?f=json`,
      method: 'GET'
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    return !!data && typeof data === 'object';
  } catch (error) {
    if (error instanceof Error) {
      throw new InspectorError(ErrorCodes.VALIDATION, 'Failed to validate ArcGIS endpoint', error);
    } else {
      throw new InspectorError(ErrorCodes.VALIDATION, 'Unknown error occurred during validation');
    }
  }
} 