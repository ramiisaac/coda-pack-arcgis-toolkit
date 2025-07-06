import * as coda from "@codahq/packs-sdk";
import {formatDate, handleArcGISError} from "../helpers/arcgis";
import {FeatureResponse, QueryParameters} from "../types/schemas";
import {isDateValue} from "./isDateValue";

export async function findNearest(
  params: [number, number],
  context: coda.ExecutionContext,
): Promise<any> {
  try {
    const [latitude, longitude] = params;
    const url =
      "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";
    const queryParams: QueryParameters = {
      f: "json",
      geometry: `${longitude},${latitude}`,
      geometryType: "esriGeometryPoint",
      spatialRel: "esriSpatialRelIntersects",
      outFields: ["*"],
      returnGeometry: false,
    };

    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, queryParams),
    });
    const data = response.body as FeatureResponse;
    handleArcGISError(data);

    if (!data.features || data.features.length === 0) {
      throw new coda.UserVisibleError(
        "No parcel found near the specified coordinates.",
      );
    }

    const feature = data.features[0];
    const attributes = feature.attributes;
    const parcelId = attributes.OBJECTID;

    return {
      PARCEL_ID: attributes.PARCEL_ID,
      ADDRESS: attributes.ADDRESS,
      OWNER: attributes.OWNER_NAME,
      VALUE: attributes.VALUE,
      ACRES: attributes.ACRES,
      ZONING: attributes.ZONING,
      SALE_DATE: isDateValue(attributes.SALE_DATE)
        ? formatDate(attributes.SALE_DATE as string)
        : "N/A",
      URL: `https://arcgis.com/apps/webappviewer/index.html?id=parcel&objectid=${parcelId}`,
    };
  } catch (error) {
    handleArcGISError(error);
  }
}
