import * as coda from "@codahq/packs-sdk";
import {buildQueryParams, handleArcGISError} from "../helpers/arcgis";

export async function lookupParcelByAddress(
  [address]: [string],
  context: coda.ExecutionContext,
) {
  try {
    let url =
      "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";
    let params = {
      f: "json",
      where: `ADDRESS='${address}'`,
      outFields: ["*"],
      returnGeometry: false,
    };
    let queryParams = buildQueryParams(params);
    let response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, queryParams),
    });
    let features = response.body.features || [];
    if (features.length === 0) {
      throw new coda.UserVisibleError(
        "No parcel found with the provided address.",
      );
    }
    let attributes = features[0].attributes;
    return {
      PARCEL_ID: attributes.PARCEL_ID,
      APN: attributes.APN,
      OWNER: attributes.OWNER_NAME,
      VALUE: attributes.VALUE,
      ACRES: attributes.ACRES,
      ZONING: attributes.ZONING,
    };
  } catch (error) {
    handleArcGISError(error);
  }
}
