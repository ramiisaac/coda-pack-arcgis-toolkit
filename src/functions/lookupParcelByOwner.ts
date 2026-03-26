import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {LookupParcels_Schema} from "../schemas/LookupParcels_Schema";
import {LookupFeature, QueryParameters} from "../types/schemas";

interface LookupResponse {
  features?: LookupFeature[];
}

type LookupParcelByOwnerResult = coda.SchemaType<typeof LookupParcels_Schema>;

function escapeSqlString(value: string): string {
  return value.replace(/'/g, "''");
}

export async function lookupParcelByOwner(
  [ownerName]: [string],
  context: coda.ExecutionContext,
): Promise<LookupParcelByOwnerResult> {
  const trimmedOwnerName = ownerName.trim();

  if (!trimmedOwnerName) {
    throw new coda.UserVisibleError("Owner name is required.");
  }

  const safeOwnerName = escapeSqlString(trimmedOwnerName);
  const url =
    "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";

  const params: QueryParameters = {
    f: "json",
    where: `OWNER_NAME LIKE '%${safeOwnerName}%'`,
    outFields: ["PARCEL_ID", "APN", "ADDRESS", "VALUE", "ACRES", "ZONING"],
    returnGeometry: false,
  };

  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, params),
    });

    const data = response.body as LookupResponse;
    const features = data.features ?? [];

    if (features.length === 0) {
      throw new coda.UserVisibleError(
        "No parcels found for the provided owner name.",
      );
    }

    return features.map((feature, index) => {
      const attributes = feature.attributes;

      return {
        id:
          attributes.PARCEL_ID ||
          attributes.APN ||
          `${trimmedOwnerName}-${index + 1}`,
        PARCEL_ID: attributes.PARCEL_ID || "",
        APN: attributes.APN || "",
        ADDRESS: attributes.ADDRESS || "",
        VALUE: typeof attributes.VALUE === "number" ? attributes.VALUE : 0,
        ACRES: typeof attributes.ACRES === "number" ? attributes.ACRES : 0,
        ZONING: attributes.ZONING || "",
      };
    });
  } catch (error) {
    throw handleArcGISError(error);
  }
}
