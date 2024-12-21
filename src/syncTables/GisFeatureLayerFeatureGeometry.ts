import * as coda from '@codahq/packs-sdk';
import { fetchAllPages, handleArcGISError, normalizeServiceUrl } from '../helpers';
import { GisFeatureLayerFeatureGeometrySchema } from '../schemas/GisFeatureLayerFeatureGeometrySchema';

export const GisFeatureLayerFeatureGeometry = coda.makeSyncTable({
  name: 'GisFeatureLayerFeatureGeometry',
  description: 'Lists geometry information for features in the specified feature layer.',
  identityName: 'GisFeatureLayerFeatureGeometry',
  schema: GisFeatureLayerFeatureGeometrySchema,
  formula: {
    name: 'SyncGisFeatureLayerFeatureGeometry',
    description: 'Syncs the GIS feature layer feature geometry.',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'layerUrl',
        description: 'URL of the feature layer.',
        required: true,
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'whereClause',
        description: 'SQL where clause to filter features.',
        required: false,
      }),
    ],
    execute: async function ([layerUrl, whereClause], context) {
      try {
        const normalizedUrl = normalizeServiceUrl(layerUrl);
        const params = {
          f: 'json',
          where: whereClause || '1=1',
          outFields: '*',
          returnGeometry: true,
          returnM: true,
          returnZ: true,
        };

        const features = await fetchAllPages(context, `${normalizedUrl}/query`, params);
        return {
          result: features.map((feature: any) => {
            const geometry = feature.geometry || {};
            const spatialReference = geometry.spatialReference || {};
            const extent = feature.extent || {};
            const centroid = feature.centroid || {};

            return {
              id: `${feature.attributes.OBJECTID}_geometry`,
              featureId: feature.attributes.OBJECTID,
              geometryType: feature.geometryType || geometry.type || '',
              coordinates: JSON.stringify(geometry.coordinates || geometry.rings || geometry.paths || geometry.points || []),
              spatialReference: {
                wkid: spatialReference.wkid,
                latestWkid: spatialReference.latestWkid,
                vcsWkid: spatialReference.vcsWkid,
                latestVcsWkid: spatialReference.latestVcsWkid,
                wkt: spatialReference.wkt,
              },
              hasM: geometry.hasM || false,
              hasZ: geometry.hasZ || false,
              area: geometry.area || 0,
              length: geometry.length || 0,
              extent: {
                xmin: extent.xmin || 0,
                ymin: extent.ymin || 0,
                xmax: extent.xmax || 0,
                ymax: extent.ymax || 0,
                zmin: extent.zmin || 0,
                zmax: extent.zmax || 0,
                mmin: extent.mmin || 0,
                mmax: extent.mmax || 0,
              },
              centroid: {
                x: centroid.x || 0,
                y: centroid.y || 0,
                z: centroid.z || 0,
                m: centroid.m || 0,
              },
              isSimple: geometry.isSimple || false,
              isValid: geometry.isValid || false,
              validationError: geometry.validationError || '',
              topologicalRelationships: JSON.stringify(geometry.topologicalRelationships || []),
              bufferDistance: geometry.bufferDistance || 0,
              convexHull: JSON.stringify(geometry.convexHull || {}),
              densifyFactor: geometry.densifyFactor || 0,
              generalizeFactor: geometry.generalizeFactor || 0,
              maxAllowableOffset: geometry.maxAllowableOffset || 0,
            };
          })
        };
      } catch (error) {
        handleArcGISError(error);
      }
    },
  },
}); 