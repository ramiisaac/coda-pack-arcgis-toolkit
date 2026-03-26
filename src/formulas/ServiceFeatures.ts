import * as coda from "@codahq/packs-sdk";
import {getServiceFeatures} from "../functions/getServiceFeatures";

const ServiceFeatureItemSchema = coda.makeObjectSchema({
  properties: {
    OBJECTID: {type: coda.ValueType.Number},
    ATTRIBUTES: coda.makeObjectSchema({
      properties: {},
    }),
    GEOMETRY: {type: coda.ValueType.String},
  },
});

type ServiceFeatureItem = coda.SchemaType<typeof ServiceFeatureItemSchema>;

interface RawServiceFeature {
  OBJECTID?: number;
  ATTRIBUTES?: Record<string, unknown>;
  GEOMETRY?: unknown;
}

export const GetServiceFeatures = {
  name: "GetServiceFeatures",
  description: "Retrieves features from an ArcGIS service.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "layerUrl",
      description: "URL of the ArcGIS service layer.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "whereClause",
      description: "SQL where clause to filter features.",
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.StringArray,
      name: "outFields",
      description: "Array of fields to include in the output.",
      required: false,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: ServiceFeatureItemSchema,
  execute: async (
    [layerUrl, whereClause, outFields]: [
      string,
      string | undefined,
      string[] | undefined,
    ],
    context: coda.ExecutionContext,
  ): Promise<ServiceFeatureItem[]> => {
    const results = (await getServiceFeatures(
      [layerUrl, whereClause, outFields],
      context,
    )) as RawServiceFeature[];

    return results.map(feature => ({
      OBJECTID: typeof feature.OBJECTID === "number" ? feature.OBJECTID : 0,
      ATTRIBUTES: feature.ATTRIBUTES ?? {},
      GEOMETRY:
        typeof feature.GEOMETRY === "string"
          ? feature.GEOMETRY
          : JSON.stringify(feature.GEOMETRY ?? null),
    }));
  },
};
