import type { SchemaType } from '@codahq/packs-sdk';
import * as coda from '@codahq/packs-sdk';
import { ArcGISHelper } from '../helpers/arcgis';
import { GisFeatureLayerFeatureGeometrySchema } from '../schemas/GisFeatureLayerFeatureGeometrySchema';

async function syncGisFeatureLayerFeatureGeometry(
  params: [string],
  context: coda.SyncExecutionContext,
): Promise<coda.SyncFormulaResult<string, string, typeof GisFeatureLayerFeatureGeometrySchema>> {
  const [layerUrl] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(layerUrl);

  try {
    const response = await context.fetcher.fetch({
      method: 'GET',
      url: `${normalizedUrl}?f=json`,
    });

    const data = response.body;
    if (!data || !data.geometry || !Array.isArray(data.geometry)) {
      throw new coda.UserVisibleError('No geometry found in this layer.');
    }

    const geometries: SchemaType<typeof GisFeatureLayerFeatureGeometrySchema>[] = data.geometry.map(
      (geom: any, index: number) => ({
        id: `${index}_${layerUrl}`,
        featureId: index,
        objectId: geom.objectId || index,
        geometryType: geom.geometryType,
        hasZ: geom.hasZ || false,
        hasM: geom.hasM || false,
        spatialReference: {
          wkid: geom.spatialReference?.wkid || 0,
          latestWkid: geom.spatialReference?.latestWkid || 0,
        },
        x: geom.x || 0,
        y: geom.y || 0,
        z: geom.z || 0,
        m: geom.m || 0,
        maxAllowableOffset: geom.maxAllowableOffset || 0,
        geometry: geom.geometry || null,
        geometryLength: geom.geometryLength || 0,
        geometryArea: geom.geometryArea || 0,
        geometryLengthUnit: geom.geometryLengthUnit || null,
        geometryAreaUnit: geom.geometryAreaUnit || null,
        geometryUnit: geom.geometryUnit || null,
        geometryUnits: geom.geometryUnits || null,
        geometryUnitsPerPixel: geom.geometryUnitsPerPixel || 0,
        geometryUnitsPerPixelY: geom.geometryUnitsPerPixelY || 0,
        geometryUnitsPerPixelX: geom.geometryUnitsPerPixelX || 0,
        geometryUnitsPerPixelZ: geom.geometryUnitsPerPixelZ || 0,
        geometryUnitsPerPixelM: geom.geometryUnitsPerPixelM || 0,
      }),
    );

    return {
      result: geometries,
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError('Failed to fetch feature geometries.');
  }
}

export const GisFeatureLayerFeatureGeometry: coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof GisFeatureLayerFeatureGeometrySchema,
  coda.SyncExecutionContext
> = {
  name: 'GisFeatureLayerFeatureGeometry',
  description: 'Lists all geometries of features in the specified feature layer.',
  identityName: 'id',
  schema: GisFeatureLayerFeatureGeometrySchema,
  formula: {
    name: 'SyncGisFeatureLayerFeatureGeometry',
    description: 'Syncs all feature geometries from the specified layer.',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'layerUrl',
        description: 'URL of the feature layer.',
        required: true,
      }),
    ],
    execute: async (params, context) => {
      const layerUrl = params[0] as string;
      return syncGisFeatureLayerFeatureGeometry([layerUrl], context);
    },
  },
  connectionRequirement: coda.ConnectionRequirement.Optional,
};
