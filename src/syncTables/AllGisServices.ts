import * as coda from "@codahq/packs-sdk";
import {ArcGISHelper} from "../helpers/arcgis";
import {generateResultType} from "../helpers/schemaHelper";
import {AllGisServices_Schema} from "../schemas/AllGisServices_Schema";
import {ArcGISResponse} from "../types/schemas";

interface ArcGISServiceEntry {
  name: string;
  type: string;
  description?: string;
}

async function syncAllGisServices(
  [url]: [string],
  context: coda.SyncExecutionContext,
): Promise<
  coda.SyncFormulaResult<string, string, typeof AllGisServices_Schema>
> {
  const normalizedUrl = ArcGISHelper.validateUrl(url);

  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`,
    });

    const arcgisResponse = response.body as ArcGISResponse;

    if (!arcgisResponse?.services || !Array.isArray(arcgisResponse.services)) {
      throw new coda.UserVisibleError("No services found at this URL.");
    }

    const services = arcgisResponse.services as ArcGISServiceEntry[];

    return {
      result: services.map((service, index) => ({
        id: `${index}_${service.name}`,
        name: service.name,
        type: service.type,
        url: `${normalizedUrl}/${service.name}`,
        description: service.description || "",
        status: "",
        lastUpdated: "",
        capabilities: [],
        metadata: "",
        authentication: {
          type: "",
          required: false,
          methods: [],
        },
      })),
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError("Failed to fetch services.");
  }
}

export const AllGisServices = {
  name: "AllGisServices",
  description: "Lists all services from the specified ArcGIS REST endpoint.",
  identityName: "gisServiceIdentifier",
  schema: AllGisServices_Schema,
  formula: {
    name: "SyncAllGisServices",
    description: "Syncs all services from the specified ArcGIS REST endpoint.",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "url",
        description: "URL of the ArcGIS REST endpoint.",
        required: true,
      }),
    ],
    execute: async ([url]: [string], context: coda.SyncExecutionContext) => {
      return syncAllGisServices([url], context);
    },
  },
};

export const AllGisServicesResult = generateResultType(AllGisServices_Schema);
