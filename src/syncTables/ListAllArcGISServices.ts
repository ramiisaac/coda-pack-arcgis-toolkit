import * as coda from "@codahq/packs-sdk";
import {ArcGISHelper} from "../helpers/arcgis";
import {ListAllArcGISServices_Schema} from "../schemas/ListAllArcGISServices_Schema";
import {ArcGISResponse} from "../types/schemas";

interface ArcGISService {
  id: string;
  serviceName: string;
  serviceType: string;
  serviceUrl: string;
  description: string;
  version: string;
}

interface ArcGISServiceResponse {
  name: string;
  type: string;
  url: string;
  description?: string;
  currentVersion?: string | number;
}

function formatService(
  service: ArcGISServiceResponse,
  index: number,
): ArcGISService {
  return {
    id: `${index}_${service.name}`,
    serviceName: service.name,
    serviceType: service.type,
    serviceUrl: service.url,
    description: service.description || "",
    version: String(service.currentVersion || ""),
  };
}

async function syncListAllArcGISServices(
  params: [string, string | undefined],
  context: coda.SyncExecutionContext,
): Promise<
  coda.SyncFormulaResult<string, string, typeof ListAllArcGISServices_Schema>
> {
  const [baseUrl, serviceType] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(baseUrl);

  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}/rest/services?f=json`,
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

    const result = services.map((service, index) =>
      formatService(service, index),
    );

    return {
      result,
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError("Failed to fetch ArcGIS services.");
  }
}

export const ListAllArcGISServices: coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof ListAllArcGISServices_Schema,
  coda.SyncExecutionContext
> = {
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
    execute: async (params, context) => {
      const baseUrl = params[0] as string;
      const serviceType = params[1] as string | undefined;
      const serviceTypeParam = serviceType || "";
      return syncListAllArcGISServices([baseUrl, serviceTypeParam], context);
    },
  },
};
