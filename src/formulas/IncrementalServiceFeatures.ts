import * as coda from "@codahq/packs-sdk";
import {incrementalServiceFeatures} from "../functions/incrementalServiceFeatures";
import {IncrementalServiceFeatures_Schema} from "../schemas/IncrementalServiceFeatures_Schema";

export const IncrementalServiceFeatures: coda.FormulaDefinition<any, any, any> =
  {
    name: "IncrementalServiceFeatures",
    description:
      "Incrementally syncs features from an ArcGIS service based on a timestamp.",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "Service Name",
        description: "Name of the ArcGIS service.",
        required: true,
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "Layer Name",
        description: "Name of the layer within the service.",
        required: true,
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "Time Field",
        description: "Name of the timestamp field to use for incremental sync.",
        required: true,
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "Last Sync Time",
        description: "Timestamp of the last sync (ISO format).",
        required: true,
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: IncrementalServiceFeatures_Schema,
    execute: async function (params, context) {
      return incrementalServiceFeatures(
        params as [string, string, string, string],
        context,
      );
    },
  };
