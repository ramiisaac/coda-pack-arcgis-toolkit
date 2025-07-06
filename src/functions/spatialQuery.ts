import * as coda from "@codahq/packs-sdk";
import {
  buildQueryParams,
  handleArcGISError,
  parseGeometry,
} from "../helpers/arcgis";
import {
  QueryParameters,
  SpatialFeature,
  SpatialResponse,
} from "../types/schemas";

export async function spatialQuery(
  [layerUrl, geometry, spatialRel, distance, units, outFields]: [
    string,
    string,
    string,
    number | undefined,
    string | undefined,
    string | undefined,
  ],
  context: coda.ExecutionContext,
): Promise<SpatialFeature[]> {
  try {
    const parsedGeometry = parseGeometry(geometry);

    if (!parsedGeometry) {
      throw new coda.UserVisibleError("Invalid geometry JSON.");
    }

    const params: QueryParameters = {
      f: "json",
      geometry: JSON.stringify(parsedGeometry),
      geometryType:
        parsedGeometry.type === "Point"
          ? "esriGeometryPoint"
          : "esriGeometryPolygon",
      spatialRel: spatialRel,
      outFields: outFields?.split(",").map(f => f.trim()) || "*",
      inSR: 4326,
      outSR: 4326,
      returnGeometry: true,
    };

    if (distance) {
      params.distance = distance;
      params.units = units || "meters";
    }

    const queryParams = buildQueryParams(params);

    const response = await context.fetcher.fetch({
      method: "POST",
      url: `${layerUrl}/query`,
      body: queryParams,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    const responseBody = response.body as SpatialResponse;
    handleArcGISError(responseBody);

    if (!responseBody.features || responseBody.features.length === 0) {
      throw new coda.UserVisibleError(
        "No features found within the specified distance.",
      );
    }

    return responseBody.features.map(feature => ({
      OBJECTID: feature.attributes.OBJECTID,
      DISTANCE: feature.distance ?? 0,
      ATTRIBUTES: feature.attributes,
      GEOMETRY: parseGeometry(feature.geometry) ?? {},
    }));
  } catch (error) {
    throw handleArcGISError(error);
  }
}
