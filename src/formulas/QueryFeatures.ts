import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers/arcgis';
import { makeNumberParameter, makeStringParameter } from '../helpers/formula';
import { QueryParameters } from '../types/common';

interface ArcGISQueryFeature {
  attributes: {
    OBJECTID: number;
    [key: string]: unknown;
  };
}

interface ArcGISQueryResponse {
  features?: ArcGISQueryFeature[];
  error?: {
    code: number;
    message: string;
  };
}

const FeatureSchema = coda.makeObjectSchema({
  properties: {
    objectId: { type: coda.ValueType.Number },
    attributes: {
      type: coda.ValueType.Object,
      properties: {},
      allowExtra: true,
    },
  },
  displayProperty: 'objectId',
});

export const QueryFeatures = coda.makeFormula({
  name: 'QueryFeatures',
  description: 'Queries features from an ArcGIS service with specified fields and conditions.',
  parameters: [
    makeStringParameter('serviceName', 'Name of the ArcGIS service'),
    makeStringParameter('fields', 'Comma-separated list of fields to return', {
      optional: true,
    }),
    makeStringParameter('where', 'SQL where clause for filtering', {
      optional: true,
    }),
    makeNumberParameter('maxRecords', 'Maximum number of records to return', {
      optional: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: FeatureSchema,
  execute: async function (
    [serviceName, fields, where, maxRecords],
    context,
  ): Promise<coda.SchemaType<typeof FeatureSchema>[]> {
    try {
      const params: QueryParameters = {
        f: 'json',
        outFields: fields?.split(',').map(f => f.trim()) || ['*'],
        where: where || '1=1',
        resultRecordCount: maxRecords || 1000,
      };
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(`${serviceName}/query`, params),
      });
      const data = response.body;
      handleArcGISError(data);

      if (!data.features || data.features.length === 0) {
        throw new coda.UserVisibleError('No features found for the given query.');
      }

      return data.features.map((feature: any) => ({
        objectId: feature.attributes.OBJECTID,
        attributes: feature.attributes,
      }));
    } catch (error) {
      handleArcGISError(error);
      throw new coda.UserVisibleError('Failed to execute QueryFeatures.');
    }
  },
});
