import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {LookupResponse, QueryParameters} from "../types/schemas";

export async function lookupParcelByAPN(
  [apn]: [string],
  context: coda.ExecutionContext,
) {
  try {
    let url =
      "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";
    let params: QueryParameters = {
      f: "json",
      where: `APN='${apn}'`,
      outFields: ["*"],
      returnGeometry: false,
    };
    let response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, params),
    });
    let features = (response.body as LookupResponse).features || [];
    if (features.length === 0) {
      throw new coda.UserVisibleError("No parcel found with the provided APN.");
    }
    let attributes = features[0].attributes;
    return {
      PARCEL_ID: attributes.PARCEL_ID,
      ADDRESS: attributes.ADDRESS,
      OWNER: attributes.OWNER_NAME,
      VALUE: attributes.VALUE,
      ACRES: attributes.ACRES,
      ZONING: attributes.ZONING,
    };
  } catch (error) {
    handleArcGISError(error);
  }
}
