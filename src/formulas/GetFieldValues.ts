import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers/arcgis';
import { makeFormula } from '../helpers/formula';
import { QueryParameters } from '../types/common';

interface FieldValue {
  VALUE: string;
  COUNT: number;
}

interface FeatureResponse {
  features?: Array<{
    attributes: {
      [key: string]: string | number | null;
    };
  }>;
}

export const GetFieldValues = makeFormula({
  name: 'GetFieldValues',
  description: 'Retrieves all unique values for a specified field.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'FieldName',
      description: 'The name of the field to retrieve values for.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  items: coda.makeObjectSchema({
    properties: {
      VALUE: { type: coda.ValueType.String },
      COUNT: { type: coda.ValueType.Number },
    },
  }),
  execute: async function ([fieldName], context): Promise<FieldValue[] | undefined> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
      const params: QueryParameters = {
        f: 'json',
        returnGeometry: false,
        outFields: [fieldName],
        orderByFields: [fieldName],
        distinct: true,
      };

      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, params),
      });

      const responseBody = response.body as FeatureResponse;
      const features = responseBody.features || [];
      const values = features.map(feature => feature.attributes[fieldName]);
      return values.map(value => ({ VALUE: String(value), COUNT: 1 }));
    } catch (error) {
      handleArcGISError(error);
    }
  },
});
