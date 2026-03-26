import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {LookupParcel_Schema} from "../schemas/LookupParcel_Schema";
import {LookupResponse, QueryParameters} from "../types/schemas";

type LookupParcelResult = coda.SchemaType<typeof LookupParcel_Schema>;

function toLookupParcelResult(
  attributes: LookupResponse["features"][number]["attributes"],
): LookupParcelResult {
  return {
    PARCEL_ID: String(attributes.PARCEL_ID ?? ""),
    ADDRESS: String(attributes.ADDRESS ?? ""),
    OWNER: String(attributes.OWNER_NAME ?? ""),
    VALUE: typeof attributes.VALUE === "number" ? attributes.VALUE : 0,
    ACRES: typeof attributes.ACRES === "number" ? attributes.ACRES : 0,
    ZONING: String(attributes.ZONING ?? ""),
  };
}

export async function lookupParcelByAddress(
  [address]: [string],
  context: coda.ExecutionContext,
): Promise<LookupParcelResult> {
  const normalizedAddress = address.trim();

  if (!normalizedAddress) {
    throw new coda.UserVisibleError("Address is required.");
  }

  try {
    const url =
      "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";

    const params: QueryParameters = {
      f: "json",
      where: `ADDRESS='${normalizedAddress.replace(/'/g, "''")}'`,
      outFields: "*",
      returnGeometry: false,
    };

    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, params),
    });

    if (response.status >= 400) {
      throw new coda.UserVisibleError(
        `Failed to fetch parcel data: ${response.status}`,
      );
    }

    const body = response.body as LookupResponse;
    const feature = body.features?.[0];

    if (!feature) {
      throw new coda.UserVisibleError(
        "No parcel found with the provided address.",
      );
    }

    return toLookupParcelResult(feature.attributes);
  } catch (error) {
    throw handleArcGISError(error);
  }
}
