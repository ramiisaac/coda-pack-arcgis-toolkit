import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {ParcelCard_Schema} from "../schemas/ParcelCard_Schema";
import {console} from "../types/consts";
import {FeatureResponse, QueryParameters} from "../types/schemas";

export async function getParcel(
  parcelId: string,
  context: coda.ExecutionContext,
): Promise<coda.Type<typeof ParcelCard_Schema> | null> {
  try {
    const queryParams: QueryParameters = {
      f: "json",
      where: `PARCELID = '${parcelId}'`,
      outFields: "*",
      returnGeometry: false,
    };
    const url = `https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query`;
    const response = await context.fetcher.fetch({
      url: url,
      method: "GET",
      qs: queryParams,
    });

    if (response.status !== 200) {
      console.error(
        `Error fetching parcel data: ${response.status} ${response.statusText}`,
      );
      throw new coda.UserVisibleError(
        `Failed to fetch parcel data for ID: ${parcelId}`,
      );
    }

    const featureResponse = response.body as FeatureResponse;

    if (featureResponse.features && featureResponse.features.length > 0) {
      const attributes = featureResponse.features[0].attributes;
      return {
        PARCELID: attributes.PARCELID,
        APN: attributes.APN,
        ADDRESS: attributes.ADDRESS,
        CITY: attributes.CITY,
        STATE: attributes.STATE,
        ZIP: attributes.ZIP,
        OWNER: attributes.OWNER,
        ACRES: attributes.ACRES,
        SITUS_ADDRESS: attributes.SITUS_ADDRESS,
        PROPERTY_TYPE: attributes.PROPERTY_TYPE,
        USE_CODE: attributes.USE_CODE,
        YEAR_BUILT: attributes.YEAR_BUILT,
        SALE_DATE: attributes.SALE_DATE,
        SALE_PRICE: attributes.SALE_PRICE,
        MARKET_VALUE: attributes.MARKET_VALUE,
      };
    } else {
      return null;
    }
  } catch (error: any) {
    handleArcGISError(error);
    return null;
  }
}
