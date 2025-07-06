import * as coda from "@codahq/packs-sdk";
import {handleArcGISError} from "../helpers/arcgis";
import {ServiceResult} from "../schemas/ServiceResult_Schema";
import {ArcGISServicesResponse, QueryParameters} from "../types/schemas";

export async function availableServices(
  [baseUrl]: [string],
  context: coda.ExecutionContext,
): Promise<ServiceResult[]> {
  try {
    const url = `${baseUrl}?f=json`;
    const params: QueryParameters = {
      f: "json",
      where: "1=1",
      outFields: "*",
      returnGeometry: false,
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, params),
    });

    const data = response.body as ArcGISServicesResponse;
    if (!data.services || data.services.length === 0) {
      throw new coda.UserVisibleError(
        "No services found in the specified directory.",
      );
    }

    return data.services.map(service => {
      const serviceType = service.type || "";
      const serviceTypeShort = serviceType.split("/").pop() || "";
      return {
        SERVICE_NAME: service.name,
        SERVICE_TYPE: serviceTypeShort,
        SERVICE_URL: service.url,
        DESCRIPTION: service.description || "",
      };
    });
  } catch (error) {
    throw handleArcGISError(error as any);
  }
}
