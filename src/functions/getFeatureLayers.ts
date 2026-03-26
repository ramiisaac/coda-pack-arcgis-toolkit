import * as coda from "@codahq/packs-sdk";
import {ArcGISHelper} from "../helpers/arcgis";
import {GetFeatureLayers_Schema} from "../schemas/GetFeatureLayers_Schema";

interface ArcGISService {
  name?: string;
  type?: string;
}

interface ArcGISServicesDirectoryResponse {
  services?: ArcGISService[];
  error?: {
    code?: number;
    message?: string;
  };
}

export async function getFeatureLayers(
  context: coda.ExecutionContext,
): Promise<Array<coda.SchemaType<typeof GetFeatureLayers_Schema>>> {
  const baseUrl = ArcGISHelper.validateUrl("https://arcgis.com");
  const url = `${baseUrl}?f=json`;

  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url,
    });

    const data = response.body as ArcGISServicesDirectoryResponse;

    if (data.error) {
      throw new coda.UserVisibleError(
        data.error.message || "Failed to fetch feature layers.",
      );
    }

    if (!Array.isArray(data.services)) {
      throw new coda.UserVisibleError(
        "Invalid response from ArcGIS services directory.",
      );
    }

    return data.services
      .filter(
        (service): service is Required<Pick<ArcGISService, "name" | "type">> =>
          Boolean(service.name) && Boolean(service.type),
      )
      .filter(service => service.type === "FeatureServer")
      .map(service => ({
        name: service.name,
      }));
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError("Failed to fetch feature layers.");
  }
}
