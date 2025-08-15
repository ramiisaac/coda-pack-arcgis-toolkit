import type {SchemaType} from "@codahq/packs-sdk";
import * as coda from "@codahq/packs-sdk";
import {ArcGISHelper} from "../helpers/arcgis";
import {GisFeatureLayerFeatureGeometry_Schema} from "../schemas/GisFeatureLayerFeatureGeometry_Schema";

async function syncGisFeatureLayerFeatureGeometry(
  params: [string],
  context: coda.SyncExecutionContext,
): Promise<
  coda.SyncFormulaResult<
    string,
    string,
    typeof GisFeatureLayerFeatureGeometry_Schema
  >
> {
  let [layerUrl] = params;
  let normalizedUrl = ArcGISHelper.validateUrl(layerUrl);

  try {
    let response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`,
    });

    let data = response.body;
    if (!data || typeof data !== 'object') {
      throw new coda.UserVisibleError("Invalid response from layer service.");
    }
    
    // Check if this is a feature layer response with geometry
    if (!data.geometry && !data.features) {
      throw new coda.UserVisibleError("No geometry or features found in this layer.");
    }

    // Handle geometry array or features with geometry
    let geometryData = data.geometry || (data.features || []).map((f: any) => f.geometry).filter(Boolean);
    if (!Array.isArray(geometryData) || geometryData.length === 0) {
      throw new coda.UserVisibleError("No geometry found in this layer.");
    }

    let geometries: SchemaType<typeof GisFeatureLayerFeatureGeometry_Schema>[] =
      geometryData.map((geom: any, index: number) => ({
        id: `${index}_${layerUrl}`,
        featureId: index,
        objectId: geom.objectId || index,
        geometryType: geom.geometryType || 'unknown',
        hasZ: geom.hasZ || false,
        hasM: geom.hasM || false,
        spatialReference: geom.spatialReference ? {
          wkid: geom.spatialReference.wkid || 0,
          latestWkid: geom.spatialReference.latestWkid || 0,
        } : { wkid: 0, latestWkid: 0 },
        x: typeof geom.x === 'number' ? geom.x : 0,
        y: typeof geom.y === 'number' ? geom.y : 0,
        z: typeof geom.z === 'number' ? geom.z : 0,
        m: typeof geom.m === 'number' ? geom.m : 0,
        maxAllowableOffset: typeof geom.maxAllowableOffset === 'number' ? geom.maxAllowableOffset : 0,
        geometry: geom.geometry ? JSON.stringify(geom.geometry) : null,
        geometryLength: typeof geom.geometryLength === 'number' ? geom.geometryLength : 0,
        geometryArea: typeof geom.geometryArea === 'number' ? geom.geometryArea : 0,
        geometryLengthUnit: geom.geometryLengthUnit || null,
        geometryAreaUnit: geom.geometryAreaUnit || null,
        geometryUnit: geom.geometryUnit || null,
        geometryUnits: geom.geometryUnits || null,
        geometryUnitsPerPixel: geom.geometryUnitsPerPixel || 0,
        geometryUnitsPerPixelY: geom.geometryUnitsPerPixelY || 0,
        geometryUnitsPerPixelX: geom.geometryUnitsPerPixelX || 0,
        geometryUnitsPerPixelZ: geom.geometryUnitsPerPixelZ || 0,
        geometryUnitsPerPixelM: geom.geometryUnitsPerPixelM || 0,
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

export const GisFeatureLayerFeatureGeometry: coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof GisFeatureLayerFeatureGeometry_Schema,
  coda.SyncExecutionContext
> = {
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
    execute: async (params, context) => {
      let layerUrl = params[0] as string;
      return syncGisFeatureLayerFeatureGeometry([layerUrl], context);
    },
  },
};
