import * as coda from '@codahq/packs-sdk';
import { ISpatialReference, Units } from '@esri/arcgis-rest-request';
// ArcGIS API Response Types

/**
 * Base response interface for ArcGIS services.
 */
export interface ArcGISResponse {
  name?: string;
  type?: string;
  description?: string;
  services?: any[];
  serviceDescription?: string;
  capabilities?: string[];
  supportedQueryFormats?: string;
  maxRecordCount?: number;
  authenticationRequired?: boolean;
  currentVersion?: number;
  layers?: any[];
  tables?: any[];
  fullExtent?: any;
  minScale?: number;
  maxScale?: number;
  documentInfo?: {
    Title?: string;
    Summary?: string;
    Description?: string;
    Credits?: string;
    Use_Limitations?: string;
  };
  accessControl?: string;
  authenticationMode?: string;
  supportedProtocols?: string[];
  featureCount?: number;
  timeInfo?: {
    updateFrequency?: string;
  };
  features?: any[];
  fields?: any[];
  error?: {
    code: number;
    message: string;
  };
}

/**
 * Response interface for ArcGIS feature services.
 */
export interface ArcGISFeatureResponse {
  objectIdFieldName: string;
  globalIdFieldName: string;
  geometryType: string;
  spatialReference: {
    wkid: number;
    latestWkid: number;
  };
  hasZ: boolean;
  hasM: boolean;
  fields: Array<{
    name: string;
    type: string;
    alias: string;
    length?: number;
    nullable: boolean;
    editable: boolean;
  }>;
  features: Array<{
    attributes: Record<string, string | number | boolean | null>;
    geometry?: {
      x: number;
      y: number;
      z?: number;
      m?: number;
    };
  }>;
}

/**
 * Interface for query parameters used in ArcGIS REST API requests.
 */
export interface QueryParameters {
  f?: 'json' | 'geojson' | 'pbf';
  where?: string;
  outFields?: string[] | '*';
  returnGeometry?: boolean;
  returnCountOnly?: boolean;
  resultOffset?: number;
  resultRecordCount?: number;
  distance?: number;
  units?: Units;
  spatialRel?: string;
  inSR?: string | ISpatialReference;
  outSR?: string | ISpatialReference;
  geometry?: string;
  geometryType?: string;
  [key: string]: string | string[] | number | boolean | ISpatialReference | undefined | '*';
}

/**
 * Interface for API clients.
 */
export interface ApiClient {
  fetch<T>(url: string, options?: coda.FetchRequest): Promise<T>;
}

/**
 * Interface for error handlers.
 */
export interface ErrorHandler {
  handleError(error: unknown): never;
}

/**
 * Interface for data mappers.
 */
export interface DataMapper<T, U> {
  map(data: T): U;
}

/**
 * Interface for GIS REST service aggregators.
 */
export interface GisRestServiceAggregator {
  id: string;
  name: string;
  type: string;
  url: string;
  provider: string;
  description: string;
  status: string;
  lastUpdated: string;
  totalServices: number;
  activeServices: number;
  inactiveServices: number;
  serviceTypes: string[];
  categories: string[];
  tags: string[];
  metadata: string;
  authentication: {
    type: string;
    required: boolean;
    methods: string[];
  };
  usage: {
    totalRequests: number;
    averageResponseTime: number;
    lastAccessDate: string;
    activeUsers: number;
  };
  settings: {
    maxRecordCount: number;
    supportedFormats: string[];
    defaultFormat: string;
    cacheEnabled: boolean;
    cacheDuration: number;
  };
  contact: {
    name: string;
    email: string;
    phone: string;
    organization: string;
  };
}

/**
 * Interface for service details.
 */
export interface ServiceDetails {
  name: string;
  type: string;
  provider?: string;
  description?: string;
  status?: string;
  tags?: string[];
  metadata?: Record<string, unknown> | string;
  authenticationMode?: string;
  supportedAuthenticationMethods?: string[];
  maxRecordCount?: number;
  supportedFormats?: string[];
  defaultFormat?: string;
  cacheEnabled?: boolean;
  cacheDuration?: number;
}

/**
 * Interface for sync table fetchers.
 */
export interface SyncTableFetcher<T> {
  fetch(context: coda.ExecutionContext, params?: any): Promise<SyncTableResult<T>>;
}

/**
 * Interface for sync table results.
 */
export interface SyncTableResult<T> {
  result: T[];
}

// Define a generic interface for formula executors
export interface FormulaExecutor<P extends coda.ParamDefs, R> {
  execute(params: coda.ParamValues<P>, context: coda.ExecutionContext): Promise<R>;
}

// Define a generic interface for card executors
export interface CardExecutor<P extends coda.ParamDefs, R> {
  execute(params: coda.ParamValues<P>, context: coda.ExecutionContext): Promise<R>;
}

export type ParamDefs = coda.ParamDefs;

// API Client Types
export interface ApiClient {
  fetch<T>(url: string, options?: coda.FetchRequest): Promise<T>;
}

// Error Handler Types
export interface ErrorHandler {
  handleError(error: unknown): never;
}

// Data Mapper Types
export interface DataMapper<T, U> {
  map(data: T): U;
}

// Service Types
export interface ServiceDetails {
  name: string;
  type: string;
  provider?: string;
  description?: string;
  status?: string;
  tags?: string[];
  metadata?: Record<string, unknown> | string;
  authenticationMode?: string;
  supportedAuthenticationMethods?: string[];
  maxRecordCount?: number;
  supportedFormats?: string[];
  defaultFormat?: string;
  cacheEnabled?: boolean;
  cacheDuration?: number;
}

export interface GisRestServiceAggregator {
  id: string;
  name: string;
  type: string;
  url: string;
  provider: string;
  description: string;
  status: string;
  lastUpdated: string;
  totalServices: number;
  activeServices: number;
  inactiveServices: number;
  serviceTypes: string[];
  categories: string[];
  tags: string[];
  metadata: string;
  authentication: {
    type: string;
    required: boolean;
    methods: string[];
  };
  usage: {
    totalRequests: number;
    averageResponseTime: number;
    lastAccessDate: string;
    activeUsers: number;
  };
  settings: {
    maxRecordCount: number;
    supportedFormats: string[];
    defaultFormat: string;
    cacheEnabled: boolean;
    cacheDuration: number;
  };
  contact: {
    name: string;
    email: string;
    phone: string;
    organization: string;
  };
}

// ArcGIS Types
export interface ArcGISFeatureResponse {
  features: Array<{
    attributes: Record<string, string | number | boolean | null>;
    geometry?: {
      x: number;
      y: number;
      z?: number | undefined;
      m?: number | undefined;
    };
  }>;
}

export interface ArcGISGeometry {
  type: 'Point' | 'Polygon' | 'Polyline';
  coordinates: number[] | number[][] | number[][][];
}

export interface QueryParameters {
  where?: string;
  outFields?: string[] | '*';
  returnGeometry?: boolean;
  resultOffset?: number;
  resultRecordCount?: number;
}

// Re-export Coda types

export interface GisService {
  id: string;
  name: string;
  type: string;
  url: string;
  serviceType?: string;
  serviceProvider?: string;
  description?: string;
  version?: string;
  status?: string;
  lastUpdated?: string;
  capabilities?: string[];
  layers?: Array<{
    id: number;
    name: string;
    type: string;
    geometryType?: string;
  }>;
  tables?: Array<{
    id: number;
    name: string;
    type: string;
  }>;
  metadata?: {
    title?: string;
    summary?: string;
    description?: string;
    credits?: string;
    useLimitations?: string;
    extent?: string;
    scaleRange?: string;
    spatialReference?: string;
    accessInformation?: string;
    licenseInfo?: string;
    tags?: string[];
    thumbnail?: string;
    created?: string;
    modified?: string;
  };
  statistics?: {
    numberOfRecords?: number;
    lastUpdate?: string;
    updateFrequency?: string;
    averageResponseTime?: number;
  };
  configuration?: {
    maxRecordCount?: number;
    supportedFormats?: string[];
    defaultFormat?: string;
    cacheEnabled?: boolean;
    cacheDuration?: number;
  };
  contact?: {
    name?: string;
    organization?: string;
    position?: string;
    phone?: string;
    email?: string;
    address?: string;
  };
  authenticationMode?: string;
  supportedAuthenticationMethods?: string[];
  authenticationRequired?: boolean;
}

// Re-export Coda types
export type {
  ExecutionContext,
  PackFormulaResult,
  ParameterType,
  ParamValues,
  Schema,
  ValueType,
} from '@codahq/packs-sdk';

export interface GisServiceInfo {
  name: string;
  type: string;
  url: string;
  provider?: string;
  description?: string;
  status?: string;
  tags?: string[];
  metadata?: Record<string, unknown>;
  authenticationMode?: string;
  supportedAuthenticationMethods?: string[];
  maxRecordCount?: number;
  supportedFormats?: string[];
  defaultFormat?: string;
  cacheEnabled?: boolean;
  cacheDuration?: number;
}
