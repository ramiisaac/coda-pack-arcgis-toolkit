import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {Feature, QueryParameters} from "../types/schemas";

export async function incrementalServiceFeatures(
  [serviceName, layerName, timeField, lastSyncTime]: [
    string,
    string,
    string,
    string,
  ],
  context: coda.ExecutionContext,
) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/${layerName}/FeatureServer/0/query`;
    const params: QueryParameters = {
      f: "json",
      where: `${timeField} >= '${lastSyncTime}'`,
      outFields: [timeField],
      returnGeometry: false,
      orderByFields: `${timeField} ASC`,
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, params),
    });
    const features = response.body.features || [];
    return features.map((feature: Feature) => ({
      OBJECTID: feature.attributes.OBJECTID,
      ATTRIBUTES: JSON.stringify(feature.attributes),
      UPDATED: feature.attributes[timeField],
    }));
  } catch (error) {
    handleArcGISError(error);
  }
}
