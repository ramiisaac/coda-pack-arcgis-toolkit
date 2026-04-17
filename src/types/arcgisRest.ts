// Canonical ArcGIS REST response interfaces for the platform pack.
// Only fields actually read by this pack are declared.

export interface ArcGisSpatialReference {
  wkid?: number;
  latestWkid?: number;
  wkt?: string;
}

export interface ArcGisPoint {
  x: number;
  y: number;
  z?: number;
  m?: number;
  spatialReference?: ArcGisSpatialReference;
}

export interface ArcGisPolyline {
  paths: number[][][];
  spatialReference?: ArcGisSpatialReference;
}

export interface ArcGisPolygon {
  rings: number[][][];
  spatialReference?: ArcGisSpatialReference;
}

export interface ArcGisExtent {
  xmin: number;
  ymin: number;
  xmax: number;
  ymax: number;
  spatialReference?: ArcGisSpatialReference;
}

export type ArcGisGeometry =
  | ArcGisPoint
  | ArcGisPolyline
  | ArcGisPolygon
  | ArcGisExtent;

/**
 * Loose geometry shape used by query responses where paths/rings/coordinates
 * may all appear depending on geometry type. Consumers narrow before use.
 */
export interface ArcGisQueryGeometry {
  type?: string;
  coordinates?: unknown;
  paths?: number[][][];
  rings?: number[][][];
  x?: number;
  y?: number;
  z?: number;
  m?: number;
  spatialReference?: ArcGisSpatialReference;
}

export interface ArcGisCodedValue {
  name: string;
  code: string | number;
}

export interface ArcGisFieldDomain {
  type: string;
  name?: string;
  description?: string;
  codedValues?: ArcGisCodedValue[];
  range?: {min?: number; max?: number} | [number, number];
}

export interface ArcGisField {
  name: string;
  type: string;
  alias?: string;
  length?: number;
  domain?: ArcGisFieldDomain | null;
  defaultValue?: string | number | boolean | null;
  nullable?: boolean;
  editable?: boolean;
  precision?: number;
  scale?: number;
  description?: string;
  visible?: boolean;
  modelName?: string;
  hasGlobalID?: boolean;
  globalIDField?: string;
  typeIDField?: string;
  relationships?: unknown[];
  subtypes?: unknown[];
  validationRule?: string;
  validationMessage?: string;
  isSystemMaintained?: boolean;
}

export type ArcGisAttributes = Record<string, unknown>;

export interface ArcGisFeature<
  Attrs extends ArcGisAttributes = ArcGisAttributes,
> {
  attributes: Attrs;
  geometry?: ArcGisQueryGeometry;
}

export interface ArcGisError {
  code: number;
  message: string;
  details?: string[];
}

export interface ArcGisQueryResponse<
  Attrs extends ArcGisAttributes = ArcGisAttributes,
> {
  features?: ArcGisFeature<Attrs>[];
  fields?: ArcGisField[];
  geometryType?: string;
  spatialReference?: ArcGisSpatialReference;
  exceededTransferLimit?: boolean;
  objectIdFieldName?: string;
  globalIdFieldName?: string;
  count?: number;
  error?: ArcGisError;
}

export interface ArcGisLayerSummary {
  id: number;
  name: string;
  type?: string;
  geometryType?: string;
  description?: string;
  copyrightText?: string;
  defaultVisibility?: boolean;
  minScale?: number;
  maxScale?: number;
  maxRecordCount?: number;
  parentLayerId?: number;
  subLayerIds?: number[] | null;
  hasZ?: boolean;
  hasM?: boolean;
}

export interface ArcGisServiceInfo {
  name?: string;
  type?: string;
  currentVersion?: number;
  serviceDescription?: string;
  description?: string;
  copyrightText?: string;
  capabilities?: string;
  maxRecordCount?: number;
  supportedQueryFormats?: string;
  hasAttachments?: boolean;
  geometryType?: string;
  objectIdField?: string;
  extent?: ArcGisExtent;
  fullExtent?: ArcGisExtent;
  spatialReference?: ArcGisSpatialReference;
  fields?: ArcGisField[];
  layers?: ArcGisLayerSummary[];
  tables?: ArcGisLayerSummary[];
  error?: ArcGisError;
}

/**
 * Narrow a caught error down to a string message without losing type safety.
 */
export function errorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "string") {
    return error;
  }
  return String(error);
}

/**
 * Narrow an unknown value to a shape that looks like an ArcGIS error envelope
 * (i.e. `{ response: { body: { error: { code, message } } } }` as produced by
 * the SDK fetcher). Returns the inner error object or `null` otherwise.
 */
export function extractArcGisError(error: unknown): ArcGisError | null {
  if (!error || typeof error !== "object") {
    return null;
  }
  const withResponse = error as {
    response?: {body?: {error?: unknown}};
    body?: {error?: unknown};
    error?: unknown;
  };
  const candidate =
    withResponse.response?.body?.error ??
    withResponse.body?.error ??
    withResponse.error;
  if (!candidate || typeof candidate !== "object") {
    return null;
  }
  const envelope = candidate as {
    code?: unknown;
    message?: unknown;
    details?: unknown;
  };
  if (typeof envelope.message !== "string") {
    return null;
  }
  return {
    code: typeof envelope.code === "number" ? envelope.code : 0,
    message: envelope.message,
    details: Array.isArray(envelope.details)
      ? envelope.details.filter((d): d is string => typeof d === "string")
      : undefined,
  };
}
