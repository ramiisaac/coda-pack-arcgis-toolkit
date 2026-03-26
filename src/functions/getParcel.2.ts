import * as coda from "@codahq/packs-sdk";
import {formatDate} from "../helpers/arcgis";
import {ParcelCard_Schema} from "../schemas/ParcelCard_Schema";
import {QueryParameters} from "../types/schemas";

interface ParcelAttributes {
  PARCEL_ID?: string | number;
  PARCELID?: string | number;
  ADDRESS?: string;
  VALUE?: number;
  ACRES?: number;
  ZONING?: string;
  SALE_DATE?: string | number;
}

interface ParcelQueryResponse {
  features?: Array<{
    attributes?: ParcelAttributes;
  }>;
  error?: {
    code?: number;
    message?: string;
  };
}

export async function getParcel(
  parcelId: string,
  context: coda.ExecutionContext,
): Promise<coda.SchemaType<typeof ParcelCard_Schema> | null> {
  const baseUrl =
    "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";

  const queryParams: QueryParameters = {
    f: "json",
    where: `PARCELID = '${parcelId}'`,
    outFields: "*",
    returnGeometry: false,
  };

  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(baseUrl, queryParams),
    });

    if (response.status >= 400) {
      throw new coda.UserVisibleError(
        `Failed to fetch parcel data for ID ${parcelId}.`,
      );
    }

    const data = response.body as ParcelQueryResponse;

    if (data.error) {
      throw new coda.UserVisibleError(
        data.error.message || `Failed to fetch parcel data for ID ${parcelId}.`,
      );
    }

    const attributes = data.features?.[0]?.attributes;
    if (!attributes) {
      return null;
    }

    const resolvedParcelId = String(
      attributes.PARCEL_ID ?? attributes.PARCELID ?? parcelId,
    );

    return {
      name: `Parcel ${resolvedParcelId}`,
      description: `Parcel details for ${resolvedParcelId}`,
      address: attributes.ADDRESS ?? "",
      value: typeof attributes.VALUE === "number" ? attributes.VALUE : 0,
      acres: typeof attributes.ACRES === "number" ? attributes.ACRES : 0,
      zoning: attributes.ZONING ?? "",
      saleDate:
        attributes.SALE_DATE !== undefined
          ? formatDate(attributes.SALE_DATE)
          : "N/A",
      url: baseUrl,
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }

    const message = error instanceof Error ? error.message : String(error);
    throw new coda.UserVisibleError(
      `Failed to fetch parcel data for ID ${parcelId}: ${message}`,
    );
  }
}
