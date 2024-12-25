// ../src/cards/ParcelTaxHistoryCard.ts

import * as coda from '@codahq/packs-sdk';
import { formatDate, handleArcGISError } from '../helpers/arcgis';
import { TaxHistoryResult, TaxHistory_Schema } from '../schemas/TaxHistory_Schema';

// Removed the interface and use the schema instead
// interface TaxHistoryAttributes {
//   PARCEL_ID: string;
//   YEAR: number;
//   TAX_AMOUNT: number;
//   DUE_DATE?: string;
//   STATUS?: string;
// }

// interface TaxHistoryResponse {
//   features: Array<{
//     attributes: TaxHistoryAttributes;
//   }>;
// }

// interface TaxHistoryResult {
//   name: string;
//   description: string;
//   yearCount: number;
//   totalTax: number;
//   latestYear: number;
//   url: string;
// }

// const TaxHistory_Schema = coda.makeObjectSchema({
//   properties: {
//     name: { type: coda.ValueType.String },
//     description: { type: coda.ValueType.String },
//     yearCount: { type: coda.ValueType.Number },
//     totalTax: { type: coda.ValueType.Number },
//     latestYear: { type: coda.ValueType.Number },
//     url: {
//       type: coda.ValueType.String,
//       codaType: coda.ValueHintType.Url,
//     },
//   },
//   displayProperty: 'name',
//   idProperty: 'name',
//   featuredProperties: ['yearCount', 'totalTax', 'latestYear'],
// });

export const ParcelTaxHistoryCard = coda.makeFormula({
  name: 'ParcelTaxHistory',
  description: 'Displays the tax history of a parcel.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'parcelId',
      description: 'The unique identifier of the parcel',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: TaxHistory_Schema,
  execute: async function ([parcelId], context): Promise<TaxHistoryResult> {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/ParcelTaxHistory/FeatureServer/0/query`;
      const params = {
        f: 'json',
        where: `PARCEL_ID=${parcelId}`,
        outFields: '*',
        orderByFields: 'YEAR DESC',
      };
      const queryParams = coda.withQueryParams(url, params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: queryParams,
      });

      const data = response.body as { features: any[] };

      if (!data.features || data.features.length === 0) {
        throw new coda.UserVisibleError(`No tax history found for parcel ID ${parcelId}.`);
      }

      let description = '';
      let totalTax = 0;
      let latestYear = 0;

      data.features.forEach((feature, index) => {
        const attrs = feature.attributes;
        if (index === 0) {
          latestYear = attrs.YEAR;
        }
        description += `### Year: ${attrs.YEAR}\n`;
        description += `- **Tax Amount:** ${attrs.TAX_AMOUNT}\n`;
        description += `- **Due Date:** ${formatDate(attrs.DUE_DATE) || 'N/A'}\n`;
        description += `- **Status:** ${attrs.STATUS || 'N/A'}\n`;
        totalTax += attrs.TAX_AMOUNT;
      });

      return {
        name: `Tax History for Parcel ${parcelId}`,
        description: description.trim(),
        yearCount: data.features.length,
        totalTax: totalTax,
        latestYear: latestYear,
        url: `https://arcgis.com/apps/webappviewer/index.html?id=parcels&objectid=${parcelId}&view=tax`,
      };
    } catch (error) {
      throw handleArcGISError(error);
    }
  },
});
