import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {FeatureResponse, FieldValue, QueryParameters} from "../types/schemas";

export async function getFieldValues(
  [fieldName]: [string],
  context: coda.ExecutionContext,
): Promise<FieldValue[] | undefined> {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${fieldName}/FeatureServer/0/query`;
    const params: QueryParameters = {
      f: "json",
      returnGeometry: false,
      outFields: [fieldName],
      orderByFields: [fieldName],
      distinct: true,
    };

    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, params),
    });

    const responseBody = response.body as FeatureResponse;
    const features = responseBody.features || [];
    const values = features.map(feature => feature.attributes[fieldName]);
    return values.map(value => ({VALUE: String(value), COUNT: 1}));
  } catch (error) {
    handleArcGISError(error);
  }
}
