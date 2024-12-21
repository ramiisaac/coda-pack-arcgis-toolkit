import * as coda from '@codahq/packs-sdk';
import { fetchAllPages, handleArcGISError, normalizeServiceUrl } from '../helpers';
import { GisFeatureLayerFeaturesSchema } from '../schemas/GisFeatureLayerFeaturesSchema';

export const GisFeatureLayerFeatures = coda.makeSyncTable({
  name: 'GisFeatureLayerFeatures',
  description: 'Lists all features in the specified feature layer.',
  identityName: 'GisFeatureLayerFeatures',
  schema: GisFeatureLayerFeaturesSchema,
  formula: {
    name: 'SyncGisFeatureLayerFeatures',
    description: 'Syncs the GIS feature layer features.',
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
      coda.makeParameter({
        type: coda.ParameterType.Boolean,
        name: 'returnGeometry',
        description: 'Whether to return geometry information.',
        required: false,
      }),
    ],
    execute: async function ([layerUrl, whereClause, returnGeometry], context) {
      try {
        const normalizedUrl = normalizeServiceUrl(layerUrl);
        const params = {
          f: 'json',
          where: whereClause || '1=1',
          outFields: '*',
          returnGeometry: returnGeometry || false,
        };

        const features = await fetchAllPages(context, `${normalizedUrl}/query`, params);
        return {
          result: features.map((feature: any, index: number) => ({
            id: `${feature.attributes.OBJECTID || index}`,
            objectId: feature.attributes.OBJECTID,
            globalId: feature.attributes.GlobalID,
            geometryType: feature.geometry?.type || '',
            geometry: JSON.stringify(feature.geometry || {}),
            attributes: JSON.stringify(feature.attributes || {}),
            hasAttachments: feature.hasAttachments || false,
            attachments: feature.attachments || [],
            parentFeatureId: feature.parentFeatureId,
            parentGlobalId: feature.parentGlobalId,
            displayFieldName: feature.displayFieldName || '',
            displayValue: feature.displayValue || '',
            editFieldsInfo: JSON.stringify(feature.editFieldsInfo || {}),
            relationships: JSON.stringify(feature.relationships || []),
            timeInfo: JSON.stringify(feature.timeInfo || {}),
            creationDate: feature.attributes.CreationDate,
            creator: feature.attributes.Creator || '',
            editDate: feature.attributes.EditDate,
            editor: feature.attributes.Editor || '',
            isNew: feature.isNew || false,
            isModified: feature.isModified || false,
            isDeleted: feature.isDeleted || false,
            isSelectedForEdit: feature.isSelectedForEdit || false,
            isEditable: feature.isEditable || false,
            canDelete: feature.canDelete || false,
            canUpdateGeometry: feature.canUpdateGeometry || false,
          }))
        };
      } catch (error) {
        handleArcGISError(error);
      }
    },
  },
}); 