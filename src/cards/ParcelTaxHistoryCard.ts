import * as coda from '@codahq/packs-sdk';
import { formatDate, handleArcGISError } from '../helpers';

interface TaxHistoryAttributes {
  PARCEL_ID: string;
  YEAR: number;
  TAX_AMOUNT: number;
  DUE_DATE?: string;
  STATUS?: string;
}

interface TaxHistoryResponse {
  features: Array<{
    attributes: TaxHistoryAttributes;
  }>;
}

// Schema for the tax history card
const TaxHistorySchema = coda.makeObjectSchema({
  properties: {
    name: { type: coda.ValueType.String },
    description: { type: coda.ValueType.String },
    yearCount: { type: coda.ValueType.Number },
    totalTax: { type: coda.ValueType.Number },
    latestYear: { type: coda.ValueType.Number },
    url: { 
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.Url,
    },
  },
  displayProperty: "name",
  titleProperty: "name",
  snippetProperty: "description",
  subtitleProperties: ["yearCount", "totalTax"],
  linkProperty: "url",
});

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
  schema: TaxHistorySchema,
  execute: async function ([parcelId], context) {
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

      const data = response.body as TaxHistoryResponse;
      if (!data.features || data.features.length === 0) {
        throw new coda.UserVisibleError('No tax history found for the provided parcel ID.');
      }

      const currencyFormatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      });

      let description = '';
      let totalTax = 0;
      let latestYear = 0;

      data.features.forEach((feature, index) => {
        const attrs = feature.attributes;
        if (index === 0) latestYear = attrs.YEAR;
        totalTax += attrs.TAX_AMOUNT;
        
        description += `### ${attrs.YEAR}\n`;
        description += `- **Tax Amount:** ${currencyFormatter.format(attrs.TAX_AMOUNT)}\n`;
        
        if (attrs.DUE_DATE) {
          description += `- **Due Date:** ${formatDate(attrs.DUE_DATE)}\n`;
        }
        if (attrs.STATUS) {
          description += `- **Status:** ${attrs.STATUS}\n`;
        }
        description += '\n';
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
      return handleArcGISError(error);
    }
  },
}); 