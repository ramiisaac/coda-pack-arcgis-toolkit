import * as coda from "@codahq/packs-sdk";
import {ArcGISHelper} from "../helpers/arcgis";
import {ListAllArcGISServices_Schema} from "../schemas/ListAllArcGISServices_Schema";
import {ArcGISResponse} from "../types/schemas";

interface ArcGISServiceResponse {
  name: string;
  type: string;
  url: string;
  description?: string;
  currentVersion?: string | number;
}

async function syncListAllArcGISServices(
  [baseUrl, serviceType]: [string, string | undefined],
  context: coda.SyncExecutionContext,
): Promise<
  coda.SyncFormulaResult<string, string, typeof ListAllArcGISServices_Schema>
> {
  const normalizedUrl = ArcGISHelper.validateUrl(baseUrl);

  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`,
    });

    const data = response.body as ArcGISResponse;
    if (!data.services || !Array.isArray(data.services)) {
      throw new coda.UserVisibleError(
        "No services found or invalid response from ArcGIS server.",
      );
    }

    let services = data.services as ArcGISServiceResponse[];

    if (serviceType) {
      services = services.filter(
        service =>
          service.type?.toLowerCase().includes(serviceType.toLowerCase()) ??
          false,
      );
    }

    if (services.length === 0) {
      throw new coda.UserVisibleError(
        serviceType
          ? `No services found matching type "${serviceType}".`
          : "No services found on the specified server.",
      );
    }

    return {
      result: services.map((service, index) => ({
        id: `${index}_${service.name}`,
        SERVICE_NAME: service.name,
        SERVICE_TYPE: service.type,
        SERVICE_URL: service.url,
        DESCRIPTION: service.description || "",
        VERSION: String(service.currentVersion || ""),
      })),
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError("Failed to fetch ArcGIS services.");
  }
}

export const ListAllArcGISServices = {
  name: "ListAllArcGISServices",
  description: "Lists all available ArcGIS services.",
  identityName: "serviceIdentifier",
  schema: ListAllArcGISServices_Schema,
  formula: {
    name: "SyncListAllArcGISServices",
    description: "Synchronizes all available ArcGIS services.",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "baseUrl",
        description: "Base URL of the ArcGIS server.",
        required: true,
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "serviceType",
        description:
          "Type of service to filter by (e.g., FeatureServer, MapServer).",
        required: false,
      }),
    ],
    execute: async (
      [baseUrl, serviceType]: [string, string?],
      context: coda.SyncExecutionContext,
    ) => {
      return syncListAllArcGISServices([baseUrl, serviceType], context);
    },
  },
};
