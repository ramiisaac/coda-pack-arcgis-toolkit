import * as coda from "@codahq/packs-sdk";
import {parseGeometry} from "../helpers/arcgis";
import type {SpatialFeature} from "../schemas/SpatialFeature_Schema";

interface ArcGISErrorPayload {
  error?: {
    code?: number;
    message?: string;
  };
}

interface SpatialQueryFeatureResponse {
  attributes: {
    OBJECTID?: number;
    [key: string]: unknown;
  };
  distance?: number;
  geometry?: unknown;
}

interface SpatialQueryResponse extends ArcGISErrorPayload {
  features?: SpatialQueryFeatureResponse[];
}

type GeometryRecord = Record<string, unknown>;

function encodeFormBody(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) {
      continue;
    }

    if (Array.isArray(value)) {
      searchParams.append(key, value.join(","));
      continue;
    }

    if (typeof value === "object") {
      searchParams.append(key, JSON.stringify(value));
      continue;
    }

    searchParams.append(key, String(value));
  }

  return searchParams.toString();
}

function isRecord(value: unknown): value is GeometryRecord {
  return typeof value === "object" && value !== null;
}

function normalizeGeometryForRequest(geometry: unknown): GeometryRecord | null {
  if (!isRecord(geometry)) {
    return null;
  }

  if (typeof geometry.x === "number" && typeof geometry.y === "number") {
    return {
      x: geometry.x,
      y: geometry.y,
      ...(typeof geometry.z === "number" ? {z: geometry.z} : {}),
      ...(typeof geometry.m === "number" ? {m: geometry.m} : {}),
      ...(isRecord(geometry.spatialReference)
        ? {spatialReference: geometry.spatialReference}
        : {}),
    };
  }

  if (Array.isArray(geometry.rings)) {
    return {
      rings: geometry.rings,
      ...(isRecord(geometry.spatialReference)
        ? {spatialReference: geometry.spatialReference}
        : {}),
    };
  }

  if (Array.isArray(geometry.paths)) {
    return {
      paths: geometry.paths,
      ...(isRecord(geometry.spatialReference)
        ? {spatialReference: geometry.spatialReference}
        : {}),
    };
  }

  if (Array.isArray(geometry.points)) {
    return {
      points: geometry.points,
      ...(isRecord(geometry.spatialReference)
        ? {spatialReference: geometry.spatialReference}
        : {}),
    };
  }

  if (
    geometry.type === "Point" &&
    Array.isArray(geometry.coordinates) &&
    geometry.coordinates.length >= 2 &&
    typeof geometry.coordinates[0] === "number" &&
    typeof geometry.coordinates[1] === "number"
  ) {
    return {
      x: geometry.coordinates[0],
      y: geometry.coordinates[1],
    };
  }

  if (geometry.type === "Polygon" && Array.isArray(geometry.coordinates)) {
    return {
      rings: geometry.coordinates,
    };
  }

  if (geometry.type === "Polyline" && Array.isArray(geometry.coordinates)) {
    return {
      paths: geometry.coordinates,
    };
  }

  return null;
}

function getEsriGeometryType(geometry: GeometryRecord): string {
  if (typeof geometry.x === "number" && typeof geometry.y === "number") {
    return "esriGeometryPoint";
  }

  if (Array.isArray(geometry.rings)) {
    return "esriGeometryPolygon";
  }

  if (Array.isArray(geometry.paths)) {
    return "esriGeometryPolyline";
  }

  if (Array.isArray(geometry.points)) {
    return "esriGeometryMultipoint";
  }

  throw new coda.UserVisibleError("Unsupported geometry format.");
}

function normalizeGeometryForResponse(
  geometry: unknown,
): Record<string, unknown> {
  if (typeof geometry === "string") {
    const parsed = parseGeometry(geometry);
    return parsed ? normalizeGeometryForResponse(parsed) : {};
  }

  const normalized = normalizeGeometryForRequest(geometry);
  return normalized ?? {};
}

function getArcGisErrorMessage(error: unknown): string | null {
  if (!isRecord(error)) {
    return null;
  }

  const directError = error.error;
  if (isRecord(directError) && typeof directError.message === "string") {
    const codePrefix =
      typeof directError.code === "number"
        ? `ArcGIS Error ${directError.code}: `
        : "";
    return `${codePrefix}${directError.message}`;
  }

  const response = error.response;
  if (
    isRecord(response) &&
    isRecord(response.body) &&
    isRecord(response.body.error)
  ) {
    const bodyError = response.body.error;
    if (typeof bodyError.message === "string") {
      const codePrefix =
        typeof bodyError.code === "number"
          ? `ArcGIS Error ${bodyError.code}: `
          : "";
      return `${codePrefix}${bodyError.message}`;
    }
  }

  return null;
}

export async function spatialQuery(
  [layerUrl, geometry, spatialRel, distance, units, outFields]: [
    string,
    string,
    string,
    number | undefined,
    string | undefined,
    string | undefined,
  ],
  context: coda.ExecutionContext,
): Promise<SpatialFeature[]> {
  try {
    const parsedGeometry = parseGeometry(geometry);

    if (!parsedGeometry) {
      throw new coda.UserVisibleError("Invalid geometry JSON.");
    }

    const normalizedGeometry = normalizeGeometryForRequest(parsedGeometry);

    if (!normalizedGeometry) {
      throw new coda.UserVisibleError("Unsupported geometry format.");
    }

    const params: Record<string, unknown> = {
      f: "json",
      geometry: normalizedGeometry,
      geometryType: getEsriGeometryType(normalizedGeometry),
      spatialRel,
      outFields: outFields
        ? outFields
            .split(",")
            .map(field => field.trim())
            .filter(Boolean)
        : "*",
      inSR: "4326",
      outSR: "4326",
      returnGeometry: true,
    };

    if (distance !== undefined) {
      params.distance = distance;
    }

    if (units) {
      params.units = units;
    }

    const response = await context.fetcher.fetch({
      method: "POST",
      url: `${layerUrl}/query`,
      body: encodeFormBody(params),
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    const responseBody = response.body as SpatialQueryResponse;
    const arcGisError = getArcGisErrorMessage(responseBody);

    if (arcGisError) {
      throw new coda.UserVisibleError(arcGisError);
    }

    if (
      !Array.isArray(responseBody.features) ||
      responseBody.features.length === 0
    ) {
      throw new coda.UserVisibleError(
        "No features found within the specified distance.",
      );
    }

    return responseBody.features.map(feature => ({
      OBJECTID:
        typeof feature.attributes.OBJECTID === "number"
          ? feature.attributes.OBJECTID
          : 0,
      DISTANCE: typeof feature.distance === "number" ? feature.distance : 0,
      ATTRIBUTES: feature.attributes,
      GEOMETRY: normalizeGeometryForResponse(feature.geometry),
    }));
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }

    const arcGisError = getArcGisErrorMessage(error);
    if (arcGisError) {
      throw new coda.UserVisibleError(arcGisError);
    }

    const message =
      error instanceof Error
        ? error.message
        : "Failed to execute spatial query.";
    throw new coda.UserVisibleError(message);
  }
}
