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
import {QueryParameters} from "../types/schemas";

interface ParcelFeatureAttributes {
  PARCEL_ID?: string | number;
  ADDRESS?: string;
  VALUE?: number;
  ACRES?: number;
  ZONING?: string;
  SALE_DATE?: string | number;
}

interface ParcelQueryResponse {
  features?: Array<{
    attributes?: ParcelFeatureAttributes;
  }>;
}

class ParcelCardExecutor {
  private readonly apiClient: CodaApiClient;

  constructor(context: coda.ExecutionContext) {
    this.apiClient = new CodaApiClient(context);
  }

  async execute([parcelId, _value]: [
    number,
    number | undefined,
  ]): Promise<ParcelCardResult> {
    try {
      const parcelUrl =
        "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";
      const queryParams: QueryParameters = {
        f: "json",
        where: `OBJECTID=${parcelId}`,
        outFields: "*",
      };

      const urlWithParams = coda.withQueryParams(parcelUrl, queryParams);
      const response = await this.apiClient.fetch<ParcelQueryResponse>(
        urlWithParams,
        {
          method: "GET",
          url: urlWithParams,
        },
      );

      const attributes = response.features?.[0]?.attributes;
      if (!attributes) {
        throw new coda.UserVisibleError(`No parcel found for ID ${parcelId}.`);
      }

      const parcelDisplayId = String(attributes.PARCEL_ID ?? parcelId);

      return {
        name: `Parcel ${parcelDisplayId}`,
        description: `Parcel details for ${parcelDisplayId}`,
        address: attributes.ADDRESS ?? "",
        value: typeof attributes.VALUE === "number" ? attributes.VALUE : 0,
        acres: typeof attributes.ACRES === "number" ? attributes.ACRES : 0,
        zoning: attributes.ZONING ?? "",
        saleDate:
          attributes.SALE_DATE !== undefined
            ? formatDate(attributes.SALE_DATE)
            : "N/A",
        url: parcelUrl,
      };
    } catch (error: unknown) {
      return new CodaErrorHandler().handle(error);
    }
  }
}

export const ParcelCard = CardBuilder.makeObjectCard({
  name: "Parcel",
  description: "Displays detailed information about a parcel.",
  resultType: coda.ValueType.Object,
  schema: ParcelCard_Schema,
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
  execute: async (
    [parcelId, value]: [number, number | undefined],
    context: coda.ExecutionContext,
  ): Promise<ParcelCardResult> => {
    const executor = new ParcelCardExecutor(context);
    return executor.execute([parcelId, value]);
  },
  cacheTtlSecs: 300,
});
