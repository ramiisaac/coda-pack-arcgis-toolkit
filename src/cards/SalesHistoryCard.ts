import * as coda from '@codahq/packs-sdk';
import { handleArcGISError, formatDate } from '../helpers';

interface SalesHistoryAttributes {
  PARCEL_ID: string;
  SALE_DATE: string;
  SALE_PRICE: number;
  BUYER?: string;
  SELLER?: string;
  SALE_TYPE?: string;
  DEED_TYPE?: string;
}

interface SalesHistoryResponse {
  features: Array<{
    attributes: SalesHistoryAttributes;
  }>;
}

// Schema for the sales history card
const SalesHistorySchema = coda.makeObjectSchema({
  properties: {
    name: { type: coda.ValueType.String },
    description: { type: coda.ValueType.String },
    saleCount: { type: coda.ValueType.Number },
    latestPrice: { type: coda.ValueType.Number },
    latestDate: { type: coda.ValueType.String },
    url: { 
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.Url,
    },
  },
  displayProperty: "name",
  titleProperty: "name",
  snippetProperty: "description",
  subtitleProperties: ["saleCount", "latestPrice"],
  linkProperty: "url",
});

export const SalesHistoryCard = coda.makeFormula({
  name: 'SalesHistory',
  description: 'Displays the sales history of a parcel.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'parcelId',
      description: 'The unique identifier of the parcel',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: SalesHistorySchema,
  execute: async function ([parcelId], context) {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/ParcelSalesHistory/FeatureServer/0/query`;
      const params = {
        f: 'json',
        where: `PARCEL_ID=${parcelId}`,
        outFields: '*',
        orderByFields: 'SALE_DATE DESC',
      };
      const queryParams = coda.withQueryParams(url, params);
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: queryParams,
      });

      const data = response.body as SalesHistoryResponse;
      if (!data.features || data.features.length === 0) {
        throw new coda.UserVisibleError('No sales history found for the provided parcel ID.');
      }

      const currencyFormatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      });

      let description = '';
      let latestPrice = 0;
      let latestDate = '';

      data.features.forEach((feature, index) => {
        const attrs = feature.attributes;
        if (index === 0) {
          latestPrice = attrs.SALE_PRICE;
          latestDate = formatDate(attrs.SALE_DATE) || 'N/A';
        }
        
        description += `### Sale on ${formatDate(attrs.SALE_DATE)}\n`;
        description += `- **Price:** ${currencyFormatter.format(attrs.SALE_PRICE)}\n`;
        
        if (attrs.BUYER) {
          description += `- **Buyer:** ${attrs.BUYER}\n`;
        }
        if (attrs.SELLER) {
          description += `- **Seller:** ${attrs.SELLER}\n`;
        }
        if (attrs.SALE_TYPE) {
          description += `- **Sale Type:** ${attrs.SALE_TYPE}\n`;
        }
        if (attrs.DEED_TYPE) {
          description += `- **Deed Type:** ${attrs.DEED_TYPE}\n`;
        }
        description += '\n';
      });

      return {
        name: `Sales History for Parcel ${parcelId}`,
        description: description.trim(),
        saleCount: data.features.length,
        latestPrice: latestPrice,
        latestDate: latestDate,
        url: `https://arcgis.com/apps/webappviewer/index.html?id=parcels&objectid=${parcelId}&view=sales`,
      };
    } catch (error) {
      return handleArcGISError(error);
    }
  },
}); 