import * as coda from '@codahq/packs-sdk';
import { CodaErrorHandler } from '../helpers/errorHandler';
import { makeFormula, makeStringParameter } from '../helpers/formula';
import { makeNumberSchema, makeObjectSchema, makeStringSchema } from '../helpers/schema';
import { buildQueryParams } from '../helpers/arcgis';

const TimeAnalysisSchema = makeObjectSchema({
  min: makeNumberSchema({ description: 'Minimum value' }),
  max: makeNumberSchema({ description: 'Maximum value' }),
  average: makeNumberSchema({ description: 'Average value' }),
  median: makeNumberSchema({ description: 'Median value' }),
  mode: makeNumberSchema({ description: 'Mode value' }),
  standardDeviation: makeNumberSchema({ description: 'Standard deviation' }),
  variance: makeNumberSchema({ description: 'Variance' }),
  count: makeNumberSchema({ description: 'Total count' }),
  uniqueCount: makeNumberSchema({ description: 'Number of unique values' }),
  nullCount: makeNumberSchema({ description: 'Number of null values' }),
  values: makeStringSchema({ description: 'All values' }),
});

export const AnalyzeTimeField = makeFormula({
  name: 'AnalyzeTimeField',
  description: 'Analyzes a time field and returns statistics.',
  parameters: [
    makeStringParameter({
      name: 'tableName',
      description: 'Name of the table to query.',
      required: true,
    }),
    makeStringParameter({
      name: 'timeField',
      description: 'Name of the time field to analyze.',
      required: true,
    }),
    makeStringParameter({
      name: 'whereClause',
      description: 'Optional SQL WHERE clause to filter records.',
      required: false,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: TimeAnalysisSchema,
  execute: async function (params, context) {
    return analyzeTimeField(params, context);
  },
});

async function analyzeTimeField(
  [tableName, timeField, whereClause]: [string, string, string | undefined],
  context: coda.ExecutionContext,
): Promise<coda.ObjectSchemaType<typeof TimeAnalysisSchema> | undefined> {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    const queryParams = buildQueryParams({
      f: 'json',
      where: whereClause || '1=1',
      outStatistics: `[{"statisticType":"min","onStatisticField":"${timeField}","outStatisticFieldName":"min"},{"statisticType":"max","onStatisticField":"${timeField}","outStatisticFieldName":"max"},{"statisticType":"avg","onStatisticField":"${timeField}","outStatisticFieldName":"average"},{"statisticType":"median","onStatisticField":"${timeField}","outStatisticFieldName":"median"},{"statisticType":"mode","onStatisticField":"${timeField}","outStatisticFieldName":"mode"},{"statisticType":"stddev","onStatisticField":"${timeField}","outStatisticFieldName":"standardDeviation"},{"statisticType":"var","onStatisticField":"${timeField}","outStatisticFieldName":"variance"}]`,
      returnGeometry: false,
      outFields: [timeField],
    });

    const response = await context.fetcher.fetch({
      method: 'GET',
      url: coda.withQueryParams(url, queryParams),
    });

    const features = response.body?.features;

    if (!features || features.length === 0) {
      return {
        min: 0,
        max: 0,
        average: 0,
        median: 0,
        mode: 0,
        standardDeviation: 0,
        variance: 0,
        count: 0,
        uniqueCount: 0,
        nullCount: 0,
        values: '',
      };
    }

    const attributes = features[0].attributes;
    const min = attributes.min;
    const max = attributes.max;
    const average = attributes.average;
    const median = attributes.median;
    const mode = attributes.mode;
    const standardDeviation = attributes.standardDeviation;
    const variance = attributes.variance;

    const numericValues = features
      .map(feature => feature.attributes[timeField])
      .filter(value => typeof value === 'number') as number[];
    const uniqueValues = [...new Set(numericValues)];
    const nullCount = features.filter(feature => feature.attributes[timeField] == null).length;
    const uniqueCount = uniqueValues.length;
    const values = features.map(feature => String(feature.attributes[timeField]));

    return {
      min: Number(min),
      max: Number(max),
      average: Number(average),
      median: Number(median),
      mode: Number(mode),
      standardDeviation,
      variance,
      count: numericValues.length,
      uniqueCount,
      nullCount,
      values: values.join(', '),
    };
  } catch (error) {
    const errorHandler = new CodaErrorHandler();
    errorHandler.handle(error);
  }
}
