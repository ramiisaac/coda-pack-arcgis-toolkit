import * as coda from "@codahq/packs-sdk";
import {buildQueryParams, handleArcGISError} from "../helpers/arcgis";
import {LookupFeature} from "../types/schemas";

export async function lookupParcelByOwner(
  [ownerName]: [string],
  context: coda.ExecutionContext,
) {
  try {
    const url =
      "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";
    const params = {
      f: "json",
      where: `OWNER_NAME LIKE '%${ownerName}%'`,
      outFields: ["*"],
      returnGeometry: false,
    };
    const queryParams = buildQueryParams(params);
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, queryParams),
    });
    const features = response.body.features || [];
    if (features.length === 0) {
      throw new coda.UserVisibleError(
        "No parcels found for the provided owner name.",
      );
    }
    return features.map((feature: LookupFeature) => ({
      PARCEL_ID: feature.attributes.PARCEL_ID,
      APN: feature.attributes.APN,
      ADDRESS: feature.attributes.ADDRESS,
      VALUE: feature.attributes.VALUE,
      ACRES: feature.attributes.ACRES,
      ZONING: feature.attributes.ZONING,
    }));
  } catch (error) {
    handleArcGISError(error);
  }
}
