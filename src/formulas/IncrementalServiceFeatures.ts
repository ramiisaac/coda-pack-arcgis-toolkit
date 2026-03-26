import * as coda from "@codahq/packs-sdk";
import {incrementalServiceFeatures} from "../functions/incrementalServiceFeatures";

const IncrementalServiceFeatureItemSchema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: {type: coda.ValueType.String, required: true},
    OBJECTID: {type: coda.ValueType.Number},
    ATTRIBUTES: {type: coda.ValueType.String},
    UPDATED: {type: coda.ValueType.String},
  },
  displayProperty: "OBJECTID",
  idProperty: "id",
  featuredProperties: ["OBJECTID", "UPDATED"],
});

type IncrementalServiceFeatureItem = coda.SchemaType<
  typeof IncrementalServiceFeatureItemSchema
>;

interface RawIncrementalServiceFeature {
  OBJECTID?: number;
  ATTRIBUTES?: string;
  UPDATED?: string;
}

export const IncrementalServiceFeatures = {
  name: "IncrementalServiceFeatures",
  description:
    "Incrementally syncs features from an ArcGIS service based on a timestamp.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "serviceName",
      description: "Name of the ArcGIS service.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "layerName",
      description: "Name of the layer within the service.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "timeField",
      description: "Name of the timestamp field to use for incremental sync.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "lastSyncTime",
      description: "Timestamp of the last sync in ISO format.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: IncrementalServiceFeatureItemSchema,
  execute: async (
    [serviceName, layerName, timeField, lastSyncTime]: [
      string,
      string,
      string,
      string,
    ],
    context: coda.ExecutionContext,
  ): Promise<IncrementalServiceFeatureItem[]> => {
    const results = (await incrementalServiceFeatures(
      [serviceName, layerName, timeField, lastSyncTime],
      context,
    )) as RawIncrementalServiceFeature[] | undefined;

    return (results ?? []).map(feature => ({
      id: String(feature.OBJECTID ?? ""),
      OBJECTID: typeof feature.OBJECTID === "number" ? feature.OBJECTID : 0,
      ATTRIBUTES: feature.ATTRIBUTES ?? "",
      UPDATED: feature.UPDATED ?? "",
    }));
  },
};
