import * as coda from '@codahq/packs-sdk';
import { fetchAllPages, handleArcGISError } from '../helpers/arcgis';
import { ServiceFeature_Schema } from '../schemas/ServiceFeature_Schema';
import { QueryParameters } from '../types/common';

interface ServiceFeature {
  OBJECTID: number;
  ATTRIBUTES: Record<string, unknown>;
  GEOMETRY: any;
}

interface ArcGISFeature {
  attributes: {
    OBJECTID: number;
    [key: string]: unknown;
  };
  geometry?: any;
}

export const GetServiceFeatures = coda.makeFormula({
  name: 'GetServiceFeatures',
  description: 'Retrieves features from an ArcGIS service.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'layerUrl',
      description: 'URL of the ArcGIS service layer.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'whereClause',
      description: 'SQL where clause to filter features.',
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.StringArray,
      name: 'outFields',
      description: 'Array of fields to include in the output.',
      required: false,
    }),
  ],
  resultType: coda.ValueType.Array,
  schema: ServiceFeature_Schema,
  execute: async function (
    [layerUrl, whereClause, outFields]: [string, string | undefined, string[] | undefined],
    context: coda.ExecutionContext,
  ): Promise<coda.SchemaType<typeof ServiceFeature_Schema>[]> {
    try {
      const params: QueryParameters = {
        f: 'json',
        where: whereClause || '1=1',
        outFields: outFields?.join(',') || '*',
        returnGeometry: true,
      };

      const features = await fetchAllPages<any>(context, `${layerUrl}/query`, params);

      if (!features.features) {
        throw new coda.UserVisibleError('No features found in this layer.');
      }

      return features.features.map((feature: any) => ({
        OBJECTID: feature.attributes.OBJECTID,
        ATTRIBUTES: feature.attributes,
        GEOMETRY: feature.geometry,
      }));
    } catch (error) {
      return handleArcGISError(error);
    }
  },
});
