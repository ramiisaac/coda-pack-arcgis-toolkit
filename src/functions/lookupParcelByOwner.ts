import * as coda from "@codahq/packs-sdk";
import {buildQueryParams, handleArcGISError} from "../helpers/arcgis";
import {LookupFeature} from "../types/schemas";

export async function lookupParcelByOwner(
  [ownerName]: [string],
  context: coda.ExecutionContext,
) {
  try {
    // Input validation
    if (!ownerName || typeof ownerName !== 'string' || ownerName.trim().length === 0) {
      throw new coda.UserVisibleError("Owner name is required and cannot be empty.");
    }

    // Sanitize input to prevent SQL injection
    const sanitizedOwnerName = ownerName.replace(/['";\\]/g, '').trim();
    if (sanitizedOwnerName.length === 0) {
      throw new coda.UserVisibleError("Invalid owner name provided.");
    }

    let url =
      "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";
    let params = {
      f: "json",
      where: `OWNER_NAME LIKE '%${sanitizedOwnerName}%'`,
      outFields: ["*"],
      returnGeometry: false,
    };
    let queryParams = buildQueryParams(params);
    let response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, queryParams),
    });
    
    // Validate response structure
    if (!response.body || typeof response.body !== 'object') {
      throw new coda.UserVisibleError("Invalid response from parcels service.");
    }
    
    let features = response.body.features || [];
    if (features.length === 0) {
      throw new coda.UserVisibleError(
        "No parcels found for the provided owner name.",
      );
    }
    
    return features.map((feature: LookupFeature) => ({
      PARCEL_ID: feature.attributes?.PARCEL_ID || '',
      APN: feature.attributes?.APN || '',
      ADDRESS: feature.attributes?.ADDRESS || '',
      VALUE: feature.attributes?.VALUE || 0,
      ACRES: feature.attributes?.ACRES || 0,
      ZONING: feature.attributes?.ZONING || '',
    }));
  } catch (error) {
    handleArcGISError(error);
  }
}
