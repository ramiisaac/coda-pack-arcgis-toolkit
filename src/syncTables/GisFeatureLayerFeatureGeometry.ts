import type {SchemaType} from "@codahq/packs-sdk";
import * as coda from "@codahq/packs-sdk";
import {ArcGISHelper} from "../helpers/arcgis";
import {GisFeatureLayerFeatureGeometry_Schema} from "../schemas/GisFeatureLayerFeatureGeometry_Schema";

interface SpatialReference {
  wkid?: number;
  latestWkid?: number;
}

interface GeometryExtent {
  xmin?: number;
  ymin?: number;
  xmax?: number;
  ymax?: number;
}

interface ArcGISGeometryRecord {
  objectId?: number;
  geometryType?: string;
  hasZ?: boolean;
  hasM?: boolean;
  spatialReference?: SpatialReference;
  x?: number;
  y?: number;
  z?: number;
  m?: number;
  rings?: number[][][];
  paths?: number[][][];
  points?: number[][];
  extent?: GeometryExtent;
  maxAllowableOffset?: number;
}

interface FeatureGeometryResponse {
  geometry?: ArcGISGeometryRecord | ArcGISGeometryRecord[];
  features?: Array<{
    geometry?: ArcGISGeometryRecord;
  }>;
}

function getGeometryType(geometry: ArcGISGeometryRecord): string {
  if (geometry.geometryType) {
    return geometry.geometryType;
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
  if (typeof geometry.x === "number" && typeof geometry.y === "number") {
    return "esriGeometryPoint";
  }
  return "unknown";
}

function getGeometryRecords(
  data: FeatureGeometryResponse,
): ArcGISGeometryRecord[] {
  if (Array.isArray(data.geometry)) {
    return data.geometry;
  }
  if (data.geometry) {
    return [data.geometry];
  }
  return (data.features ?? []).reduce<ArcGISGeometryRecord[]>(
    (records, feature) => {
      if (feature.geometry) {
        records.push(feature.geometry);
      }
      return records;
    },
    [],
  );
}

async function syncGisFeatureLayerFeatureGeometry(
  [layerUrl]: [string],
  context: coda.SyncExecutionContext,
): Promise<
  coda.SyncFormulaResult<
    string,
    string,
    typeof GisFeatureLayerFeatureGeometry_Schema
  >
> {
  const normalizedUrl = ArcGISHelper.validateUrl(layerUrl);

  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`,
    });

    const data = response.body as FeatureGeometryResponse;
    const geometryData = getGeometryRecords(data);

    if (geometryData.length === 0) {
      throw new coda.UserVisibleError("No geometry found in this layer.");
    }

    const geometries: SchemaType<
      typeof GisFeatureLayerFeatureGeometry_Schema
    >[] = geometryData.map((geom: ArcGISGeometryRecord, index: number) => ({
      id: `${index}_${layerUrl}`,
      featureId: index,
      objectId: typeof geom.objectId === "number" ? geom.objectId : index,
      geometryType: getGeometryType(geom),
      hasZ: Boolean(geom.hasZ),
      hasM: Boolean(geom.hasM),
      spatialReference: {
        wkid: geom.spatialReference?.wkid ?? 0,
        latestWkid: geom.spatialReference?.latestWkid ?? 0,
      },
      x: typeof geom.x === "number" ? geom.x : 0,
      y: typeof geom.y === "number" ? geom.y : 0,
      z: typeof geom.z === "number" ? geom.z : 0,
      m: typeof geom.m === "number" ? geom.m : 0,
      ...(Array.isArray(geom.rings) ? {rings: geom.rings} : {}),
      ...(Array.isArray(geom.paths) ? {paths: geom.paths} : {}),
      ...(Array.isArray(geom.points) ? {points: geom.points} : {}),
      ...(geom.extent
        ? {
            extent: {
              xmin: geom.extent.xmin ?? 0,
              ymin: geom.extent.ymin ?? 0,
              xmax: geom.extent.xmax ?? 0,
              ymax: geom.extent.ymax ?? 0,
            },
          }
        : {}),
      maxAllowableOffset:
        typeof geom.maxAllowableOffset === "number"
          ? geom.maxAllowableOffset
          : 0,
    }));

    return {
      result: geometries,
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError("Failed to fetch feature geometries.");
  }
}

export const GisFeatureLayerFeatureGeometry = {
  name: "GisFeatureLayerFeatureGeometry",
  description:
    "Lists all geometries of features in the specified feature layer.",
  identityName: "featureGeometryIdentifier",
  schema: GisFeatureLayerFeatureGeometry_Schema,
  formula: {
    name: "SyncGisFeatureLayerFeatureGeometry",
    description: "Syncs all feature geometries from the specified layer.",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "layerUrl",
        description: "URL of the feature layer.",
        required: true,
      }),
    ],
    execute: async (
      [layerUrl]: [string],
      context: coda.SyncExecutionContext,
    ) => {
      return syncGisFeatureLayerFeatureGeometry([layerUrl], context);
    },
  },
};
