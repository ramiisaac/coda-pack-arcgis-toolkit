import * as coda from '@codahq/packs-sdk';
import { ArcGISHelper } from '../helpers/arcgis';
import { CodaErrorHandler } from '../helpers/errorHandler';
import { makeFormula, makeStringParameter } from '../helpers/formula';
import { makeNumberSchema, makeObjectSchema, makeStringSchema } from '../helpers/schema';
import { generateResultType } from '../helpers/schemaHelper';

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
  definition: {
    name: 'AnalyzeTimeField',
    description: 'Analyzes a time field in an ArcGIS feature layer.',
    parameters: [
      makeStringParameter('url', 'The URL of the ArcGIS feature layer.'),
      makeStringParameter('field', 'The name of the time field to analyze.'),
    ],
    resultType: coda.ValueType.Object,
    schema: generateResultType(TimeAnalysisSchema),
    execute: async function (
      [url, field]: [string | undefined, string | undefined],
      context: coda.ExecutionContext,
    ): Promise<coda.ObjectSchemaType<typeof TimeAnalysisSchema> | undefined> {
      if (!url || !field) {
        throw new coda.UserVisibleError('URL and field are required.');
      }
      const normalizedUrl = ArcGISHelper.validateUrl(url);
      try {
        const response = await context.fetcher.fetch({
          method: 'GET',
          url: `${normalizedUrl}/query?where=1=1&outFields=${field}&f=json`,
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

        const values = features
          .map((feature: any) => (feature?.attributes ? feature.attributes[field] : undefined))
          .filter((value: any) => value != null);
        const numericValues = values.map((value: any) => Number(value)).filter((value: any) => !isNaN(value));
        const sortedValues = [...numericValues].sort((a, b) => a - b);

        const min = Math.min(...numericValues);
        const max = Math.max(...numericValues);
        const average = numericValues.reduce((a: number, b: number) => a + b, 0) / numericValues.length;

        const mid = Math.floor(sortedValues.length / 2);
        const median =
          sortedValues.length % 2 !== 0 ? sortedValues[mid] : (sortedValues[mid - 1] + sortedValues[mid]) / 2;

        const counts: { [key: number]: number } = {};
        numericValues.forEach((value: any) => {
          counts[value] = (counts[value] || 0) + 1;
        });
        const mode = Object.keys(counts).reduce((a, b) => (counts[a] > counts[b] ? a : b), '');

        const variance =
          numericValues.reduce((a: number, b: number) => a + Math.pow(b - average, 2), 0) / numericValues.length;
        const standardDeviation = Math.sqrt(variance);

        const uniqueCount = new Set(numericValues).size;
        const nullCount = features.length - values.length;

        return {
          min,
          max,
          average,
          median,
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
    },
  },
});
