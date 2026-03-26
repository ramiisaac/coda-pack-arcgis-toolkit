import * as coda from "@codahq/packs-sdk";
import {spatialQuery} from "../functions/spatialQuery";
import {SpatialFeature_Schema} from "../schemas/SpatialFeature_Schema";
import type {SpatialFeature} from "../schemas/SpatialFeature_Schema";

export const SpatialQuery = {
  name: "SpatialQuery",
  description: "Performs a spatial query on an ArcGIS feature layer.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "layerUrl",
      description: "URL of the ArcGIS feature layer.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "geometry",
      description: "JSON representation of the geometry to query against.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "spatialRel",
      description:
        "Spatial relationship, for example esriSpatialRelIntersects.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "distance",
      description: "Distance for the spatial relationship.",
      optional: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "units",
      description: "Units for the distance, for example meters.",
      optional: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "outFields",
      description: "Comma-separated list of fields to include in the output.",
      optional: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: SpatialFeature_Schema,
  execute: async (
    [layerUrl, geometry, spatialRel, distance, units, outFields]: [
      string,
      string,
      string,
      number | undefined,
      string | undefined,
      string | undefined,
    ],
    context: coda.ExecutionContext,
  ): Promise<SpatialFeature[]> => {
    return spatialQuery(
      [layerUrl, geometry, spatialRel, distance, units, outFields],
      context,
    );
  },
};
