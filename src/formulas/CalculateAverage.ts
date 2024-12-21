import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

export const CalculateAverage = coda.makeFormula({
  name: 'CalculateAverage',
  description: 'Calculates the average property value by zoning.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Table Name',
      description: 'Name of the table to query.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Value Field',
      description: 'The field to average.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Group By Field',
      description: 'The field to group by.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        GROUP: { type: coda.ValueType.String },
        AVERAGE_VALUE: { type: coda.ValueType.Number },
        COUNT: { type: coda.ValueType.Number },
        MIN_VALUE: { type: coda.ValueType.Number },
        MAX_VALUE: { type: coda.ValueType.Number },
      },
      displayProperty: 'GROUP',
    }),
  }),
  execute: async function ([tableName, valueField, groupByField], context) {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
      const params = {
        f: 'json',
        where: '1=1',
        outFields: `${groupByField},${valueField}`,
        groupByFieldsForStatistics: groupByField,
        statistics: `AVG(${valueField}) avg_${valueField}`,
      };
      const queryParams = buildQueryParams(params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, queryParams),
      });
      const statistics = response.body.features;
      return statistics.map((stat: any) => ({
        GROUP: stat.attributes[groupByField],
        AVERAGE_VALUE: stat.attributes[`avg_${valueField}`],
        COUNT: stat.attributes[`count_${valueField}`],
        MIN_VALUE: stat.attributes[`min_${valueField}`],
        MAX_VALUE: stat.attributes[`max_${valueField}`],
      }));
    } catch (error) {
      handleArcGISError(error);
    }
  },
}); 