import * as coda from '@codahq/packs-sdk';
import { fetchAllPages, handleArcGISError, normalizeServiceUrl } from '../helpers';
import { GisFeatureLayerFeatureAttributesSchema } from '../schemas/GisFeatureLayerFeatureAttributesSchema';

export const GisFeatureLayerFeatureAttributes = coda.makeSyncTable({
  name: 'GisFeatureLayerFeatureAttributes',
  description: 'Lists all attributes of features in the specified feature layer.',
  identityName: 'GisFeatureLayerFeatureAttributes',
  schema: GisFeatureLayerFeatureAttributesSchema,
  formula: {
    name: 'SyncGisFeatureLayerFeatureAttributes',
    description: 'Syncs the GIS feature layer feature attributes.',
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
        
        // First, get the field information
        const fieldsResponse = await context.fetcher.fetch({
          method: 'GET',
          url: coda.withQueryParams(normalizedUrl, { f: 'json' }),
        });
        const fields = fieldsResponse.body.fields || [];
        
        // Then, get the features
        const params = {
          f: 'json',
          where: whereClause || '1=1',
          outFields: '*',
          returnGeometry: false,
        };

        const features = await fetchAllPages(context, `${normalizedUrl}/query`, params);
        
        // Create a flat list of all attributes
        const attributes: any[] = [];
        features.forEach((feature: any) => {
          const featureId = feature.attributes.OBJECTID;
          fields.forEach((field: any) => {
            attributes.push({
              id: `${featureId}_${field.name}`,
              featureId: featureId,
              fieldName: field.name,
              fieldAlias: field.alias || field.name,
              fieldType: field.type,
              fieldValue: feature.attributes[field.name],
              domain: JSON.stringify(field.domain || {}),
              isNullable: field.nullable || false,
              isEditable: field.editable || false,
              length: field.length,
              precision: field.precision,
              scale: field.scale,
              defaultValue: field.defaultValue,
              validationRule: field.validationRule || '',
              validationMessage: field.validationMessage || '',
              isSystemMaintained: field.isSystemMaintained || false,
              isRequired: !field.nullable,
              isVisible: field.visible !== false,
              modelName: field.modelName || '',
              hasGlobalID: field.hasGlobalID || false,
              globalIDField: field.globalIDField || '',
              typeIDField: field.typeIDField || '',
              relationships: JSON.stringify(field.relationships || []),
              subtypes: JSON.stringify(field.subtypes || []),
            });
          });
        });

        return {
          result: attributes
        };
      } catch (error) {
        handleArcGISError(error);
      }
    },
  },
}); 