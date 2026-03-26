import * as coda from "@codahq/packs-sdk";
import {QueryParameters} from "../types/schemas";

interface ArcGISQueryFeature {
  attributes?: Record<string, unknown>;
  geometry?: unknown;
}

interface ArcGISQueryResponse {
  features?: ArcGISQueryFeature[];
  error?: {
    code?: number;
    message?: string;
  };
}

export interface ServiceFeatureResult {
  OBJECTID: number;
  ATTRIBUTES: Record<string, unknown>;
  GEOMETRY: unknown;
}

function getArcGISErrorMessage(data: ArcGISQueryResponse): string | undefined {
  return data.error?.message;
}

export async function getServiceFeatures(
  [layerUrl, whereClause, outFields]: [
    string,
    string | undefined,
    string[] | undefined,
  ],
  context: coda.ExecutionContext,
): Promise<ServiceFeatureResult[]> {
  try {
    const params: QueryParameters = {
      f: "json",
      where: whereClause || "1=1",
      outFields: outFields && outFields.length > 0 ? outFields : "*",
      returnGeometry: true,
    };

    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(`${layerUrl}/query`, params),
    });

    if (response.status >= 400) {
      throw new coda.UserVisibleError(
        `Failed to fetch service features: ${response.status}`,
      );
    }

    const data = response.body as ArcGISQueryResponse;
    const arcgisErrorMessage = getArcGISErrorMessage(data);

    if (arcgisErrorMessage) {
      throw new coda.UserVisibleError(arcgisErrorMessage);
    }

    const features = data.features ?? [];

    return features.map((feature, index) => {
      const attributes = feature.attributes ?? {};
      const objectIdValue = attributes.OBJECTID;

      return {
        OBJECTID: typeof objectIdValue === "number" ? objectIdValue : index,
        ATTRIBUTES: attributes,
        GEOMETRY: feature.geometry ?? null,
      };
    });
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }

    const message = error instanceof Error ? error.message : String(error);
    throw new coda.UserVisibleError(
      `Failed to fetch service features: ${message}`,
    );
  }
}
