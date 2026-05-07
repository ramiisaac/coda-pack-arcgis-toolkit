import * as coda from "@codahq/packs-sdk";
import {ObjectSchema} from "@codahq/packs-sdk";
import {
  IFeature,
  IPoint,
  IPolygon,
  IPolyline,
  ISpatialReference,
  Units,
} from "@esri/arcgis-rest-request";
import {
  makeNumberSchema,
  makeObjectSchema,
  makeStringSchema,
} from "../helpers/schema";
import type {
  ArcGisExtent,
  ArcGisField,
  ArcGisFieldDomain,
  ArcGisLayerSummary,
  ArcGisQueryGeometry,
} from "./arcgisRest";

export interface StatsResponse {
  features: Array<{
    attributes: Record<string, number>;
  }>;
}

export interface SpatialFeature {
  OBJECTID: number;
  DISTANCE: number;
  ATTRIBUTES: Record<string, unknown>;
  GEOMETRY: ArcGisQueryGeometry;
}

export interface SpatialResponse {
  features?: Array<{
    attributes: {
      OBJECTID: number;
      [key: string]: unknown;
    };
    distance?: number;
    geometry?: ArcGisQueryGeometry;
  }>;
}

export interface _ServiceFeature {
  OBJECTID: number;
  ATTRIBUTES: Record<string, unknown>;
  GEOMETRY: Record<string, unknown>;
}

export interface ArcGISFeature extends IFeature {
  geometry: IPoint | IPolygon | IPolyline;
  attributes: ArcGISFeatureAttributes;
}

interface ArcGISQueryFeature {
  attributes: {
    OBJECTID: number;
    [key: string]: unknown;
  };
}

export interface _ArcGISQueryResponse {
  features?: ArcGISQueryFeature[];
  error?: {
    code: number;
    message: string;
  };
}

export interface LookupFeature {
  attributes: {
    PARCEL_ID: string;
    APN: string;
    ADDRESS: string;
    OWNER_NAME: string;
    VALUE: number;
    ACRES: number;
    ZONING: string;
  };
}
export interface LookupResponse {
  features: LookupFeature[];
}
export interface FeatureLayer {
  LAYER_ID: number;
  LAYER_NAME: string;
  DESCRIPTION: string;
  GEOMETRY_TYPE: string;
  HAS_Z: boolean;
  HAS_M: boolean;
}
export interface ArcGISLayer {
  id: number;
  name: string;
  description?: string;
  geometryType?: string;
  hasZ?: boolean;
  hasM?: boolean;
}
export interface ArcGISLayerResponse {
  layers?: ArcGISLayer[];
  error?: {
    code: number;
    message: string;
  };
}
export interface _ArcGISService {
  SERVICE_NAME: string;
  SERVICE_TYPE: string;
  SERVICE_URL: string;
  DESCRIPTION: string;
  VERSION: string;
}
export interface ArcGISServiceResponse {
  name: string;
  type: string;
  url: string;
  description?: string;
  currentVersion?: string | number;
}
export interface ArcGISServicesResponse {
  services?: ArcGISServiceResponse[];
  error?: {
    code: number;
    message: string;
  };
}
interface ServiceField {
  NAME: string;
  TYPE: string;
  ALIAS: string;
  NULLABLE: boolean;
  EDITABLE: boolean;
}
export interface ServiceMetadata {
  NAME: string;
  TYPE: string;
  DESCRIPTION: string;
  FIELDS: ServiceField[];
  CAPABILITIES: string[];
  MAX_RECORD_COUNT: number;
  SUPPORTED_QUERIES: string[];
}
export interface ArcGISField {
  name: string;
  type: string;
  alias?: string;
  nullable?: boolean;
  editable?: boolean;
  domain?: ArcGisFieldDomain | null;
}
export interface ArcGISMetadata {
  name?: string;
  type?: string;
  description?: string;
  fields?: ArcGISField[];
  capabilities?: string;
  maxRecordCount?: number;
  supportedQueryFormats?: string;
  error?: {
    code: number;
    message: string;
  };
}
export interface FieldValue {
  VALUE: string;
  COUNT: number;
}
export interface FeatureResponse {
  features?: Array<{
    attributes: Record<string, string | number | null>;
  }>;
  error?: {
    code: number;
    message: string;
  };
}
export const TimeAnalysisSchema = makeObjectSchema({
  min: makeNumberSchema({description: "Minimum value"}),
  max: makeNumberSchema({description: "Maximum value"}),
  average: makeNumberSchema({description: "Average value"}),
  median: makeNumberSchema({description: "Median value"}),
  mode: makeNumberSchema({description: "Mode value"}),
  standardDeviation: makeNumberSchema({description: "Standard deviation"}),
  variance: makeNumberSchema({description: "Variance"}),
  count: makeNumberSchema({description: "Total count"}),
  uniqueCount: makeNumberSchema({description: "Number of unique values"}),
  nullCount: makeNumberSchema({description: "Number of null values"}),
  values: makeStringSchema({description: "All values"}),
});
export interface ArcGISService {
  name: string;
  type: string;
  url: string;
  description?: string;
}
export interface ArcGISServicesResponse {
  services?: ArcGISServiceResponse[];
  error?: {
    code: number;
    message: string;
  };
}
export interface ArcGISResponse {
  name?: string;
  type?: string;
  description?: string;
  services?: ArcGISServiceResponse[];
  serviceDescription?: string;
  capabilities?: string[];
  supportedQueryFormats?: string;
  maxRecordCount?: number;
  authenticationRequired?: boolean;
  currentVersion?: number;
  layers?: ArcGisLayerSummary[];
  tables?: ArcGisLayerSummary[];
  fullExtent?: ArcGisExtent;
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
  features?: ArcGISFeature[];
  fields?: ArcGisField[];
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

export interface TokenResponse {
  token: string;
  access_token?: string;
  token_type?: string;
  expires_in?: number;
}

export interface ValidateResponse {
  valid: boolean;
}

export interface MunicipalityConfig {
  name: string;
  baseUrl: string;
  parcelLayer: string;
  parcelIdField: string;
  addressField: string;
  ownerField: string;
  valueField: string;
  acresField: string;
  zoningField: string;
  saleDateField: string;
}
/**
 * Interface for query parameters used in ArcGIS REST API requests.
 */

export interface QueryParameters {
  where?: string;
  outFields?: string[] | string;
  returnGeometry?: boolean;
  returnCountOnly?: boolean;
  resultOffset?: number;
  resultRecordCount?: number;
  geometry?: string;
  geometryType?: string;
  inSR?: string | number;
  outSR?: string | number;
  spatialRel?: string;
  f?: "json" | "geojson" | "pbf";
  distance?: number;
  units?: Units | string;
  [key: string]:
    | string
    | string[]
    | number
    | boolean
    | ISpatialReference
    | undefined
    | "*";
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

export interface SyncTableFetcher<T, P = unknown> {
  fetch(
    context: coda.ExecutionContext,
    params?: P,
  ): Promise<SyncTableResult<T>>;
}
/**
 * Interface for sync table results.
 */

export interface SyncTableResult<T> {
  result: T[];
}
// Define a generic interface for formula executors

export interface FormulaExecutor<P, R> {
  execute(
    params: P,
    context: coda.ExecutionContext,
  ): Promise<R | coda.UserVisibleError>;
}
// Define a generic interface for card executors

export interface CardExecutor<R, _S = unknown, P = unknown> {
  execute(
    params: P,
    context: coda.ExecutionContext,
  ): Promise<R | coda.UserVisibleError>;
}

export interface ArcGISPointGeometry {
  type: "Point";
  coordinates: [number, number];
}

export interface ArcGISPolygonGeometry {
  type: "Polygon";
  coordinates: number[][][];
}

export interface ArcGISPolylineGeometry {
  type: "Polyline";
  coordinates: number[][][];
}

export type ArcGISGeometry =
  | IPoint
  | IPolygon
  | IPolyline
  | ArcGISPointGeometry
  | ArcGISPolygonGeometry
  | ArcGISPolylineGeometry;

export interface ArcGISFeatureAttributes {
  OBJECTID: number;
  [key: string]: unknown;
}

export function isArcGISGeometry(
  geometry: unknown,
): geometry is ArcGISGeometry {
  if (!geometry || typeof geometry !== "object") {
    return false;
  }
  const g = geometry as Record<string, unknown>;
  if ("x" in g && "y" in g) {
    return true;
  }
  if ("rings" in g && Array.isArray(g.rings)) {
    return true;
  }
  if ("paths" in g && Array.isArray(g.paths)) {
    return true;
  }
  if (typeof g.type === "string" && Array.isArray(g.coordinates)) {
    return true;
  }
  return false;
}

export function isArcGISFeatureAttributes(
  attributes: unknown,
): attributes is ArcGISFeatureAttributes {
  if (!attributes || typeof attributes !== "object") {
    return false;
  }
  const attrs = attributes as Record<string, unknown>;
  return "OBJECTID" in attrs && typeof attrs.OBJECTID === "number";
}

export function isArcGISFeature(feature: unknown): feature is ArcGISFeature {
  if (!feature || typeof feature !== "object") {
    return false;
  }
  const f = feature as Record<string, unknown>;
  return (
    "geometry" in f &&
    isArcGISGeometry(f.geometry) &&
    "attributes" in f &&
    isArcGISFeatureAttributes(f.attributes)
  );
}

export function getGeometryType(geometry: ArcGISGeometry): string {
  if ("type" in geometry && typeof geometry.type === "string") {
    return geometry.type;
  }
  if ("x" in geometry && "y" in geometry) {
    return "Point";
  }
  if ("rings" in geometry) {
    return "Polygon";
  }
  if ("paths" in geometry) {
    return "Polyline";
  }
  return "";
}

export type GeometryCoordinates =
  | number[]
  | number[][]
  | number[][][]
  | number[][][][];

export function getGeometryCoordinates(
  geometry: ArcGISGeometry,
): GeometryCoordinates {
  if ("coordinates" in geometry && Array.isArray(geometry.coordinates)) {
    return geometry.coordinates as GeometryCoordinates;
  }
  if ("x" in geometry && "y" in geometry) {
    return [geometry.x, geometry.y];
  }
  if ("rings" in geometry && Array.isArray(geometry.rings)) {
    return geometry.rings;
  }
  if ("paths" in geometry && Array.isArray(geometry.paths)) {
    return geometry.paths;
  }
  return [];
}

export interface Feature {
  attributes: {
    OBJECTID: number;
    [key: string]: unknown;
  };
  distance?: number;
}

export interface SyncTableDef<T> {
  name: string;
  description: string;
  identityName: string;
  schema: ObjectSchema<string, string>;
  formula: {
    name: string;
    description: string;
    parameters: coda.ParamDefs;
    execute: (
      params: coda.ParamValues<coda.ParamDefs>,
      context: coda.SyncExecutionContext,
    ) => Promise<{result: T[]}>;
  };
}
