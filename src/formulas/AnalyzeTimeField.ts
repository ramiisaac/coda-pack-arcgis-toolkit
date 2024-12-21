import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

interface TimeInterval {
  INTERVAL: string;
  COUNT: number;
  PERCENTAGE?: number;
}

interface TimeFieldAttributes {
  [key: string]: string | number;
  count: number;
}

interface TimeFieldResponse {
  features?: Array<{
    attributes: TimeFieldAttributes;
  }>;
}

type IntervalType = 'MONTH' | 'YEAR' | 'QUARTER';

const formatInterval = (value: string | number, interval: IntervalType): string => {
  const numValue = Number(value);
  switch (interval) {
    case 'MONTH':
      return new Date(2000, numValue - 1).toLocaleString('default', { month: 'long' });
    case 'QUARTER':
      return `Q${numValue}`;
    case 'YEAR':
      return String(numValue);
    default:
      return String(value);
  }
};

export const AnalyzeTimeField = coda.makeFormula({
  name: 'AnalyzeTimeField',
  description: 'Analyzes time field data by specified interval.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Table Name',
      description: 'Name of the table to query.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Time Field',
      description: 'The time field to analyze.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Interval',
      description: 'The interval to group by.',
      required: true,
      options: [
        { name: 'Month', value: 'MONTH' },
        { name: 'Quarter', value: 'QUARTER' },
        { name: 'Year', value: 'YEAR' },
      ],
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema(
    coda.makeObjectSchema({
      properties: {
        INTERVAL: { type: coda.ValueType.String },
        COUNT: { type: coda.ValueType.Number },
        PERCENTAGE: { type: coda.ValueType.Number },
      },
      displayProperty: 'INTERVAL',
    })
  ),
  execute: async function (
    [tableName, timeField, interval]: [string, string, IntervalType],
    context: coda.ExecutionContext,
  ): Promise<TimeInterval[]> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
      const params: Record<string, unknown> = {
        f: 'json',
        where: '1=1',
        outFields: timeField,
        groupByFieldsForStatistics: `EXTRACT(${interval} FROM ${timeField})`,
        orderByFields: `EXTRACT(${interval} FROM ${timeField})`,
        statistics: `COUNT(${timeField}) count`,
      };
      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });

      const responseBody = response.body as TimeFieldResponse;
      if (!responseBody.features || responseBody.features.length === 0) {
        throw new coda.UserVisibleError('No time field data found for analysis.');
      }

      const totalCount = responseBody.features.reduce(
        (sum, result) => sum + Number(result.attributes.count || 0),
        0
      );

      return responseBody.features.map((result) => {
        const count = Number(result.attributes.count || 0);
        const percentage = totalCount > 0 ? (count / totalCount) * 100 : 0;
        const intervalValue = formatInterval(result.attributes[timeField] ?? '', interval);

        return {
          INTERVAL: intervalValue,
          COUNT: count,
          PERCENTAGE: Number(percentage.toFixed(2)),
        };
      });
    } catch (error) {
      return handleArcGISError(error);
    }
  },
}); 