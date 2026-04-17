// ../src/cards/SalesHistoryCard.ts

import * as coda from "@codahq/packs-sdk";
import {formatDate, handleArcGISError} from "../helpers/arcgis";
import {
  SalesHistoryResult,
  SalesHistory_Schema,
} from "../schemas/SalesHistory_Schema";
import {ArcGisQueryResponse} from "../types/arcgisRest";

interface SalesHistoryAttributes {
  PARCEL_ID?: string | number;
  SALE_DATE?: string | number;
  SALE_PRICE?: number;
  BUYER?: string;
  SELLER?: string;
  SALE_TYPE?: string;
  DEED_TYPE?: string;
  [key: string]: unknown;
}

// Removed the interface and use the schema instead
// interface SalesHistoryAttributes {
//   PARCEL_ID: string;
//   SALE_DATE: string;
//   SALE_PRICE: number;
//   BUYER?: string;
//   SELLER?: string;
//   SALE_TYPE?: string;
//   DEED_TYPE?: string;
// }

// interface SalesHistoryResponse {
//   features: Array<{
//     attributes: SalesHistoryAttributes;
//   }>;
// }

// interface SalesHistoryResult {
//   name: string;
//   description: string;
//   saleCount: number;
//   latestPrice: number;
//   latestDate: string;
//   url: string;
// }

// const SalesHistory_Schema = coda.makeObjectSchema({
//   properties: {
//     name: { type: coda.ValueType.String },
//     description: { type: coda.ValueType.String },
//     saleCount: { type: coda.ValueType.Number },
//     latestPrice: { type: coda.ValueType.Number },
//     latestDate: { type: coda.ValueType.String },
//     url: {
//       type: coda.ValueType.String,
//       codaType: coda.ValueHintType.Url,
//     },
//   },
//   displayProperty: 'name',
//   idProperty: 'name',
//   featuredProperties: ['saleCount', 'latestPrice', 'latestDate'],
// });

export const SalesHistoryCard = coda.makeFormula({
  name: "SalesHistory",
  description: "Displays the sales history of a parcel.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "parcelId",
      description: "The unique identifier of the parcel",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: SalesHistory_Schema,
  execute: async function ([parcelId], context): Promise<SalesHistoryResult> {
    try {
      let url =
        "https://arcgis.com/arcgis/rest/services/ParcelSalesHistory/FeatureServer/0/query";
      let params = {
        f: "json",
        where: `PARCEL_ID=${parcelId}`,
        outFields: "*",
        orderByFields: "SALE_DATE DESC",
      };
      let queryParams = coda.withQueryParams(url, params);
      let response = await context.fetcher.fetch({
        method: "GET",
        url: queryParams,
      });

      let data = response.body as ArcGisQueryResponse<SalesHistoryAttributes>;

      if (!data.features || data.features.length === 0) {
        throw new coda.UserVisibleError(
          `No sales history found for parcel ID ${parcelId}.`,
        );
      }

      let currencyFormatter = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      });

      let description = "";
      let latestPrice = 0;
      let latestDate = "";

      data.features.forEach((feature, index) => {
        const attrs = feature.attributes;
        const salePrice = attrs.SALE_PRICE ?? 0;
        const saleDate = attrs.SALE_DATE ?? "";
        if (index === 0) {
          latestPrice = salePrice;
          latestDate = formatDate(saleDate) || "N/A";
        }

        description += `### Sale on ${formatDate(saleDate)}\n`;
        description += `- **Price:** ${currencyFormatter.format(salePrice)}\n`;
        description += `- **Buyer:** ${attrs.BUYER || "N/A"}\n`;
        description += `- **Seller:** ${attrs.SELLER || "N/A"}\n`;
        description += `- **Sale Type:** ${attrs.SALE_TYPE || "N/A"}\n`;
        description += `- **Deed Type:** ${attrs.DEED_TYPE || "N/A"}\n`;
      });

      return {
        id: String(parcelId),
        name: `Sales History for Parcel ${parcelId}`,
        description: description.trim(),
        saleCount: data.features.length,
        latestPrice: latestPrice,
        latestDate: latestDate,
        url: `https://arcgis.com/apps/webappviewer/index.html?id=parcels&objectid=${parcelId}&view=sales`,
      };
    } catch (error) {
      throw handleArcGISError(error);
    }
  },
});
