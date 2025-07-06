import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {ArcGISMetadata, ServiceMetadata} from "../types/schemas";

export async function inspectService(
  [serviceName]: [string],
  context: coda.ExecutionContext,
): Promise<ServiceMetadata> {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer/0?f=json`;
    const response = await context.fetcher.fetch({
      method: "GET",
      url,
    });

    const metadata = response.body as ArcGISMetadata;

    if (metadata.error) {
      throw new coda.UserVisibleError(
        `ArcGIS Error: ${metadata.error.message}`,
      );
    }

    if (!metadata.name) {
      throw new coda.UserVisibleError("Service metadata not found or invalid.");
    }

    return {
      NAME: metadata.name,
      TYPE: metadata.type || "Unknown",
      DESCRIPTION: metadata.description || "",
      FIELDS: (metadata.fields || []).map(field => ({
        NAME: field.name,
        TYPE: field.type,
        ALIAS: field.alias || "",
        NULLABLE: field.nullable ?? false,
        EDITABLE: field.editable ?? false,
      })),
      CAPABILITIES: metadata.capabilities
        ? metadata.capabilities.split(",").map(cap => cap.trim())
        : [],
      MAX_RECORD_COUNT: metadata.maxRecordCount || 1000,
      SUPPORTED_QUERIES: metadata.supportedQueryFormats
        ? metadata.supportedQueryFormats.split(",").map(fmt => fmt.trim())
        : [],
    };
  } catch (error) {
    throw handleArcGISError(error);
  }
}
