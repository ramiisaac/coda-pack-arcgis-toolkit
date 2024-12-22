import * as coda from '@codahq/packs-sdk';

export const TimeFieldAnalysisSchema = coda.makeObjectSchema({
  properties: {
    field: { type: coda.ValueType.String },
    minDate: { type: coda.ValueType.String },
    maxDate: { type: coda.ValueType.String },
    uniqueDates: { type: coda.ValueType.Number },
    nullCount: { type: coda.ValueType.Number },
    totalCount: { type: coda.ValueType.Number },
  },
  displayProperty: 'field',
});

export type TimeFieldAnalysis = coda.SchemaType<typeof TimeFieldAnalysisSchema>;
