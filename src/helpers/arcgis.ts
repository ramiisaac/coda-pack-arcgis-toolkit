import * as coda from "@codahq/packs-sdk";

import {
  IQueryFeaturesOptions,
  queryFeatures,
} from "@esri/arcgis-rest-feature-service";

import {geocode} from "@esri/arcgis-rest-geocoding";

import {
  IAuthenticationManager,
  IFeature,
  IGeometry,
} from "@esri/arcgis-rest-request";

import {solveRoute} from "@esri/arcgis-rest-routing";
import {ApiError} from "../errors/ApiError";
import {ValidationError} from "../errors/ValidationError";
import {ArcGISGeometry, QueryParameters} from "../types/schemas";
import {CodaErrorHandler} from "./errorHandler";

export class ArcGISHelper {
  /**
   * Normalize ArcGIS service URLs by ensuring correct format and protocol.
   */
  static normalizeServiceUrl = (url: string): string => {
    if (!url) {
      throw new ValidationError("URL is required");
    }

    url = url.replace(/\/+$/, "");
    if (!url.includes("/rest/services")) {
      url = `${url}/rest/services`;
    }
    if (!url.startsWith("http")) {
      url = `https://${url}`;
    }

    return url;
  };

  /**
   * Build query parameters for ArcGIS REST API requests.
   */
  static buildQueryParams = (params: QueryParameters): string => {
    if (!params) {
      throw new ValidationError("Query parameters are required");
    }

    return Object.entries(params)
      .filter(([_, value]) => value !== undefined)
      .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
      .join("&");
  };

  /**
   * Handles errors from ArcGIS REST API responses.
   */
  static handleArcGISError = (response: any): void => {
    if (response?.error) {
      throw new ApiError(
        response.error.message || "An unknown ArcGIS error occurred",
        response.error.code,
        response,
      );
    }
  };

  /**
   * Validates if a given URL is a valid ArcGIS REST service URL.
   */
  static validateUrl = (url: string): string => {
    if (!url) {
      throw new ValidationError("URL is required");
    }

    try {
      let normalizedUrl = ArcGISHelper.normalizeServiceUrl(url);
      if (!normalizedUrl.includes("/rest/services")) {
        throw new ValidationError("Invalid ArcGIS REST service URL");
      }
      return normalizedUrl;
    } catch (error) {
      if (error instanceof Error) {
        throw new ValidationError(error.message);
      }
      throw new ValidationError("Invalid URL format");
    }
  };

  /**
   * Fetches all pages of data from an ArcGIS service.
   */
  static fetchAllPages = async <T extends IFeature>(
    context: coda.SyncExecutionContext,
    url: string,
    params: QueryParameters,
    pageSize: number = 1000,
  ): Promise<T[]> => {
    if (!url || !context) {
      throw new ValidationError("URL and context are required");
    }

    try {
      let token = await context.fetcher
        .fetch({
          method: "GET",
          url: `${url}/token`,
        })
        .then(response => response.body?.token);

      let authentication: IAuthenticationManager = {
        getToken: () => Promise.resolve(token || ""),
        portal: "https://www.arcgis.com/sharing/rest",
      } as IAuthenticationManager;

      let queryOptions: IQueryFeaturesOptions = {
        url: url,
        where: params.where,
        outFields: Array.isArray(params.outFields)
          ? params.outFields
          : params.outFields || "*",
        returnGeometry: params.returnGeometry,
        geometry: params.geometry
          ? (ArcGISHelper.parseGeometry(params.geometry) as IGeometry)
          : undefined,
        authentication: authentication,
        maxAllowableOffset: pageSize,
        outSpatialReference: params.outSpatialReference,
        f: "json" as const,
        ...params,
      };

      let response = await queryFeatures(queryOptions);

      ArcGISHelper.handleArcGISError(response);

      if (!("features" in response)) {
        throw new ValidationError("Invalid response format: missing features");
      }

      return response.features as T[];
    } catch (error) {
      let errorHandler = new CodaErrorHandler();
      errorHandler.handle(error);
    }
    return [] as T[];
  };

  /**
   * Formats a date string or timestamp into a readable format.
   */
  static formatDate = (date: string | number): string => {
    if (!date) return "N/A";

    try {
      let dateObj = new Date(date);
      return isNaN(dateObj.getTime())
        ? "N/A"
        : dateObj.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
    } catch {
      return "N/A";
    }
  };

  /**
   * Parses a geometry string into an ArcGIS geometry object.
   */
  static parseGeometry = (geometry: string): ArcGISGeometry | null => {
    if (!geometry) return null;

    try {
      let parsed = JSON.parse(geometry);
      if (!parsed || typeof parsed !== "object") return null;

      if (parsed.x !== undefined && parsed.y !== undefined) {
        return {type: "Point", coordinates: [parsed.x, parsed.y]};
      }
      if (Array.isArray(parsed.rings)) {
        return {type: "Polygon", coordinates: parsed.rings};
      }
      if (Array.isArray(parsed.paths)) {
        return {type: "Polyline", coordinates: parsed.paths};
      }
      return null;
    } catch {
      return null;
    }
  };

  /**
   * Checks if a service requires authentication.
   */
  static requiresAuthentication = (
    serviceDetails: Record<string, unknown>,
  ): boolean => {
    return Boolean(serviceDetails?.authenticationRequired);
  };

  /**
   * Geocodes an address to coordinates.
   */
  static geocodeAddress = async (
    address: string,
    context: coda.ExecutionContext,
  ): Promise<{x: number; y: number} | null> => {
    let token = await context.fetcher
      .fetch({
        method: "GET",
        url: `${context.endpoint}/token`,
      })
      .then(response => response.body?.token);

    let authentication: IAuthenticationManager = {
      getToken: () => Promise.resolve(token || ""),
      portal: "https://www.arcgis.com/sharing/rest",
    };

    let response = await geocode({
      address: address,
      authentication: authentication,
    });

    return response.candidates?.[0]
      ? {
          x: response.candidates[0].location.x,
          y: response.candidates[0].location.y,
        }
      : null;
  };

  /**
   * Calculates a route between two points.
   */
  static calculateRoute = async (
    stops: [number, number][],
    context: coda.ExecutionContext,
  ): Promise<any> => {
    let token = await context.fetcher
      .fetch({
        method: "GET",
        url: `${context.endpoint}/token`,
      })
      .then(response => response.body?.token);

    let authentication: IAuthenticationManager = {
      getToken: () => Promise.resolve(token || ""),
      portal: "https://www.arcgis.com/sharing/rest",
    };

    return solveRoute({
      stops: stops,
      authentication: authentication,
    });
  };
}

// Export convenience functions
export const {
  normalizeServiceUrl,
  buildQueryParams,
  handleArcGISError,
  validateUrl,
  fetchAllPages,
  formatDate,
  parseGeometry,
  requiresAuthentication,
  geocodeAddress,
  calculateRoute,
} = ArcGISHelper;
