import * as coda from '@codahq/packs-sdk';

// Validate the URL
export function validateUrl(url: string): void {
  if (!url) {
    throw new coda.UserVisibleError('Service URL is required');
  }
}

// Error handling for ArcGIS API responses
export function handleArcGISError(error: unknown): never {
  if (error instanceof coda.UserVisibleError) {
    throw error;
  }

  if (error && typeof error === 'object' && 'response' in error) {
    const response = (error as { response?: { body?: { error?: unknown } } }).response;
    if (response?.body?.error) {
      const arcGisError = response.body.error as { message?: string; details?: string[] };
      throw new coda.UserVisibleError(
        `ArcGIS API Error: ${arcGisError.message || arcGisError.details?.[0] || 'Unknown error'}`,
      );
    }
  }

  throw new coda.UserVisibleError(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
}

// Format date strings consistently
export function formatDate(dateString: string | number | null): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toISOString().split('T')[0];
}

// Build query parameters for ArcGIS REST API calls
export function buildQueryParams(params: Record<string, unknown>): Record<string, string> {
  const queryParams: Record<string, string> = { f: 'json', ...params };
  return Object.entries(queryParams).reduce((acc, [key, value]) => {
    acc[key] = typeof value === 'object' ? JSON.stringify(value) : String(value);
    return acc;
  }, {} as Record<string, string>);
}

// Fetch all pages of results from ArcGIS REST API
export async function fetchAllPages(
  context: coda.ExecutionContext,
  url: string,
  params: Record<string, unknown>,
  maxRecordsPerPage = 1000,
): Promise<unknown[]> {
  const allFeatures: unknown[] = [];
  let resultOffset = 0;
  let hasMore = true;

  while (hasMore) {
    const pageParams = {
      ...params,
      resultOffset,
      resultRecordCount: maxRecordsPerPage,
    };
    const queryParams = buildQueryParams(pageParams);
    const response = await context.fetcher.fetch({
      method: 'GET',
      url: coda.withQueryParams(url, queryParams),
    });

    const features = response.body.features || [];
    allFeatures.push(...features);

    resultOffset += features.length;
    hasMore = features.length === maxRecordsPerPage;
  }

  return allFeatures;
}

// Validate and normalize ArcGIS service URL
export function normalizeServiceUrl(url: string): string {
  if (!url) {
    throw new coda.UserVisibleError('Service URL is required');
  }

  // Remove trailing slashes
  url = url.replace(/\/+$/, '');

  // Ensure URL starts with https://
  if (!url.startsWith('https://')) {
    url = `https://${url}`;
  }

  // Ensure URL ends with /rest/services if it's a root URL
  if (!url.includes('/rest/services')) {
    url = `${url}/rest/services`;
  }

  return url;
}

// Get authentication token from context
export function getAuthToken(context: coda.ExecutionContext): string {
  const token = context.invocationToken;
  if (!token) {
    throw new coda.UserVisibleError('Not authenticated. Please provide an API key.');
  }
  return token;
}

// Parse and validate geometry
export function parseGeometry(geometry: unknown): Record<string, unknown> | null {
  if (!geometry) return null;

  try {
    const parsedGeometry = typeof geometry === 'string' ? JSON.parse(geometry) : geometry;

    if (
      typeof parsedGeometry !== 'object' ||
      !parsedGeometry ||
      !('type' in parsedGeometry) ||
      !('coordinates' in parsedGeometry)
    ) {
      throw new Error('Invalid geometry format');
    }

    return parsedGeometry as Record<string, unknown>;
  } catch (error) {
    throw new coda.UserVisibleError('Invalid geometry format');
  }
}

// Format field values based on their type
export function formatFieldValue(value: unknown, fieldType: string): unknown {
  if (value === null || value === undefined) return null;

  switch (fieldType.toLowerCase()) {
    case 'esrifieldtypeoid':
    case 'esrifieldtypeinteger':
      return parseInt(String(value), 10);
    case 'esrifieldtypedouble':
    case 'esrifieldtypesingle':
      return parseFloat(String(value));
    case 'esrifieldtypedate':
      return formatDate(String(value));
    case 'esrifieldtypestring':
      return String(value);
    case 'esrifieldtypeboolean':
      return Boolean(value);
    default:
      return value;
  }
}

// Build where clause for queries
export function buildWhereClause(filters: Record<string, unknown>): string {
  if (!filters || Object.keys(filters).length === 0) {
    return '1=1';
  }

  return Object.entries(filters)
    .map(([field, value]) => {
      if (value === null) {
        return `${field} IS NULL`;
      }
      if (typeof value === 'string') {
        return `${field}='${value}'`;
      }
      return `${field}=${value}`;
    })
    .join(' AND ');
}

// Format error messages for user display
export function formatErrorMessage(error: unknown): string {
  if (error instanceof coda.UserVisibleError) {
    return error.message;
  }

  if (error && typeof error === 'object' && 'response' in error) {
    const response = (error as { response?: { body?: { error?: unknown } } }).response;
    if (response?.body?.error) {
      const arcGisError = response.body.error as { message?: string; details?: string[] };
      return `ArcGIS API Error: ${arcGisError.message || arcGisError.details?.[0] || 'Unknown error'}`;
    }
  }

  return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
} 