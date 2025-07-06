import * as coda from "@codahq/packs-sdk";
import {spatialQuery} from "../functions/spatialQuery";
import {SpatialFeature_Schema} from "../schemas/SpatialFeature_Schema";

export const SpatialQuery: coda.FormulaDefinition<any, any, any> = {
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
      description: "Spatial relationship (e.g., esriSpatialRelIntersects).",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: "distance",
      description: "Distance for the spatial relationship.",
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "units",
      description: "Units for the distance (e.g., meters).",
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "outFields",
      description: "Comma-separated list of fields to include in the output.",
      required: false,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: SpatialFeature_Schema,
  execute: async function (params, context) {
    return spatialQuery(
      params as [
        string,
        string,
        string,
        number | undefined,
        string | undefined,
        string | undefined,
      ],
      context,
    );
  },
};
