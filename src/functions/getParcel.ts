import * as coda from "@codahq/packs-sdk";
import {formatDate, handleArcGISError} from "../helpers/arcgis";
import {ParcelCardResult} from "../schemas/ParcelCard_Schema";
import {FeatureResponse, QueryParameters} from "../types/schemas";

interface ParcelAttributes {
  PARCEL_ID?: string | number;
  PARCELID?: string | number;
  ADDRESS?: string;
  VALUE?: number;
  ACRES?: number;
  ZONING?: string;
  SALE_DATE?: string | number;
}

const PARCEL_QUERY_URL =
  "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";

export async function getParcel(
  parcelId: string,
  context: coda.ExecutionContext,
): Promise<ParcelCardResult | null> {
  try {
    const queryParams: QueryParameters = {
      f: "json",
      where: `PARCELID = '${parcelId}'`,
      outFields: "*",
      returnGeometry: false,
    };

    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(PARCEL_QUERY_URL, queryParams),
    });

    if (response.status >= 400) {
      throw new coda.UserVisibleError(
        `Failed to fetch parcel data for ID ${parcelId}: ${response.status}`,
      );
    }

    const featureResponse = response.body as FeatureResponse;
    const attributes = featureResponse.features?.[0]?.attributes as
      | ParcelAttributes
      | undefined;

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
      url: PARCEL_QUERY_URL,
    };
  } catch (error) {
    throw handleArcGISError(error);
  }
}
