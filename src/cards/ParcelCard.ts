// ../src/cards/ParcelCard.ts

import * as coda from "@codahq/packs-sdk";
import {CodaApiClient} from "../helpers/apiClient";
import {formatDate} from "../helpers/arcgis";
import {CardBuilder} from "../helpers/card";
import {CodaErrorHandler} from "../helpers/errorHandler";
import {
  ParcelCardResult,
  ParcelCard_Schema,
} from "../schemas/ParcelCard_Schema";
import {ApiClient, CardExecutor, QueryParameters} from "../types/schemas";

class ParcelCardExecutor
  implements
    CardExecutor<
      ParcelCardResult,
      typeof ParcelCard_Schema,
      [number, number | undefined]
    >
{
  private readonly apiClient: ApiClient;
  private readonly errorHandler: CodaErrorHandler;

  constructor(context: coda.ExecutionContext) {
    this.apiClient = new CodaApiClient(context);
    this.errorHandler = new CodaErrorHandler();
  }

  async execute([parcelId, value]: [number, number | undefined]): Promise<
    ParcelCardResult | coda.UserVisibleError
  > {
    try {
      const parcelUrl = `https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query`;
      const queryParams: QueryParameters = {
        f: "json",
        where: `OBJECTID=${parcelId}`,
        outFields: "*",
      };
      const urlWithParams = coda.withQueryParams(parcelUrl, queryParams);
      const response = await this.apiClient.fetch<{features: any[]}>(
        urlWithParams,
        {
          method: "GET",
          url: urlWithParams,
        },
      );
      const feature = response.features[0];
      const attributes = feature.attributes;

      return {
        name: `Parcel ${attributes.PARCEL_ID}`,
        description: `Parcel details for ${attributes.PARCEL_ID}`,
        address: attributes.ADDRESS,
        value: attributes.VALUE,
        acres: attributes.ACRES,
        zoning: attributes.ZONING,
        saleDate: formatDate(attributes.SALE_DATE),
        url: parcelUrl,
      };
    } catch (error) {
      return this.errorHandler.handle(error);
    }
  }
}

// Export the parcel card formula
export const ParcelCard = CardBuilder.makeObjectCard({
  name: "Parcel",
  description: "Displays detailed information about a parcel.",
  schema: ParcelCard_Schema,
  execute: async ([parcelId, value]: [number, number | undefined], context) => {
    const executor = new ParcelCardExecutor(context);
    return executor.execute([parcelId, value], context);
  },
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "parcelId",
      description: "The unique identifier of the parcel",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "value",
      description: "The assessed value of the parcel.",
      optional: true,
    }),
  ],
  cacheTtlSecs: 300,
});
