import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers/arcgis';
import { makeStringParameter } from '../helpers/formula';

interface ArcGISFeature {
  attributes: Record<string, unknown>;
}

interface ArcGISResponse {
  features?: ArcGISFeature[];
  error?: {
    code: number;
    message: string;
  };
}

// Create schema for the average result
const AverageResultSchema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    group: { type: coda.ValueType.String },
    average: { type: coda.ValueType.Number },
    count: { type: coda.ValueType.Number },
  },
  displayProperty: 'group',
  identity: {
    name: 'AverageResult',
  },
});

export const CalculateAverage = coda.makeFormula({
  name: 'CalculateAverage',
  description: 'Calculate average values for a numeric field, optionally grouped by another field.',
  parameters: [
    makeStringParameter('serviceName', 'Name of the ArcGIS service'),
    makeStringParameter('fieldName', 'Name of the numeric field to average'),
  ],
  resultType: coda.ValueType.Number,
  execute: async function ([serviceName, fieldName], context): Promise<number> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer/0/query`;
      const params = buildQueryParams({
        f: 'json',
        outStatistics: `[{"statisticType":"avg","onStatisticField":"${fieldName}","outStatisticFieldName":"average"}]`,
        returnGeometry: false,
      });

      const response = await context.fetcher.fetch({
        method: 'GET',
        url: `${serviceName}/query?${params}`,
      });

      const data = response.body as ArcGISResponse;
      handleArcGISError(data);

      if (!data.features || data.features.length === 0) {
        throw new coda.UserVisibleError('No data found to calculate average.');
      }

      const average = data.features[0].attributes.average as number;
      return average;
    } catch (error) {
      if (error instanceof Error) {
        throw new coda.UserVisibleError(error.message);
      }
      throw new coda.UserVisibleError('An unknown error occurred while calculating average.');
    }
  },
});
