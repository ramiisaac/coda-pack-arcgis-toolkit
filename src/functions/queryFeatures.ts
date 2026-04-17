import * as coda from "@codahq/packs-sdk";
import {FeatureSchema} from "../formulas/FeatureSchema";
import {handleArcGISError} from "../helpers/arcgis";
import {ArcGisAttributes, ArcGisQueryResponse} from "../types/arcgisRest";
import {QueryParameters} from "../types/schemas";

export async function queryFeatures(
  [serviceName, fields, where, maxRecords]: [
    string,
    string | undefined,
    string | undefined,
    number | undefined,
  ],
  context: coda.ExecutionContext,
): Promise<coda.SchemaType<typeof FeatureSchema>[]> {
  try {
    const normalizedServiceName = serviceName.trim();
    if (!normalizedServiceName) {
      throw new coda.UserVisibleError("Service name is required.");
    }

    const normalizedFields = fields
      ?.split(",")
      .map(f => f.trim())
      .filter(Boolean);

    let params: QueryParameters = {
      f: "json",
      outFields:
        normalizedFields && normalizedFields.length > 0
          ? normalizedFields
          : ["*"],
      where: where || "1=1",
      resultRecordCount: maxRecords || 1000,
    };
    let response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(`${normalizedServiceName}/query`, params),
    });
    let data = response.body as ArcGisQueryResponse;
    handleArcGISError(data);

    if (!data.features || data.features.length === 0) {
      throw new coda.UserVisibleError("No features found for the given query.");
    }

    return data.features.map(feature => {
      const attributes = feature.attributes as ArcGisAttributes;
      const objectId = attributes.OBJECTID;
      return {
        objectId:
          typeof objectId === "number"
            ? objectId
            : typeof objectId === "string"
              ? Number(objectId)
              : 0,
        attributes: attributes as Record<
          string,
          string | number | boolean | null
        >,
      };
    });
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    if (error instanceof Error && error.message) {
      throw new coda.UserVisibleError(error.message);
    }
    handleArcGISError(error);
    throw new coda.UserVisibleError("Failed to execute QueryFeatures.");
  }
}
