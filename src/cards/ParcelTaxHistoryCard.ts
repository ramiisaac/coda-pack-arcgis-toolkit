// ../src/cards/ParcelTaxHistoryCard.ts
import * as coda from "@codahq/packs-sdk";
import {formatDate} from "../helpers/arcgis";
import {CodaErrorHandler} from "../helpers/errorHandler";
import {
  TaxHistoryResult,
  TaxHistory_Schema,
} from "../schemas/TaxHistory_Schema";

const TAX_HISTORY_URL =
  "https://arcgis.com/arcgis/rest/services/ParcelTaxHistory/FeatureServer/0/query";

export const ParcelTaxHistoryCard = coda.makeFormula({
  name: "ParcelTaxHistory",
  description: "Displays the tax history of a parcel.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "parcelId",
      description: "The unique identifier of the parcel",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: TaxHistory_Schema,
  execute: async function (
    [parcelId],
    context,
  ): Promise<TaxHistoryResult | coda.UserVisibleError> {
    let errorHandler = new CodaErrorHandler();
    try {
      let params = {
        f: "json",
        where: `PARCEL_ID=${parcelId}`,
        outFields: "*",
        orderByFields: "YEAR DESC",
      };
      let queryParams = coda.withQueryParams(TAX_HISTORY_URL, params);
      let response = await context.fetcher.fetch({
        method: "GET",
        url: queryParams,
      });

      if (response.status >= 400) {
        throw new Error(`HTTP error ${response.status}`);
      }

      let data = response.body;
      if (!data.features || data.features.length === 0) {
        throw new Error(`No tax history found for parcel ID ${parcelId}`);
      }

      let description = "";
      let totalTax = 0;
      let latestYear = Number(data.features[0].attributes.YEAR || 0);

      data.features.forEach((feature: any) => {
        let attributes = feature.attributes;
        description += `Year: ${attributes.YEAR}, Tax: ${attributes.TAX_AMOUNT}`;
        if (attributes.DUE_DATE) {
          description += `, Due Date: ${formatDate(attributes.DUE_DATE)}`;
        }
        if (attributes.STATUS) {
          description += `, Status: ${attributes.STATUS}`;
        }
        description += "\n";
        totalTax += attributes.TAX_AMOUNT;
        latestYear = latestYear || Number(attributes.YEAR || 0);
      });

      return {
        name: `Tax History for Parcel ${parcelId}`,
        description: description.trim(),
        yearCount: data.features.length,
        totalTax: totalTax,
        latestYear: latestYear,
        url: `https://arcgis.com/apps/webappviewer/index.html?id=parcels&objectid=${parcelId}&view=tax`,
      };
    } catch (error: any) {
      return errorHandler.handle(error);
    }
  },
});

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
