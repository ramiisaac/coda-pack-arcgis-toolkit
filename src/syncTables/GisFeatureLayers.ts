import * as coda from "@codahq/packs-sdk";
import {ArcGISHelper} from "../helpers/arcgis";
import {GisFeatureLayers_Schema} from "../schemas/GisFeatureLayers_Schema";
import {ArcGISResponse} from "../types/schemas";

interface GisFeatureLayer {
  id: string;
  layerId: number;
  name: string;
  type: string;
  geometryType: string;
  capabilities: string[];
  supportedQueryFormats: string;
  supportedOperations: string;
}

interface ArcGISLayer {
  id: number;
  name: string;
  type: string;
  geometryType: string;
  capabilities: string;
  supportedQueryFormats: string;
  supportedOperations: string;
}

function formatLayer(layer: ArcGISLayer, _index: number): GisFeatureLayer {
  return {
    id: `${layer.id}`,
    layerId: layer.id,
    name: layer.name,
    type: layer.type,
    geometryType: layer.geometryType,
    capabilities: layer.capabilities.split(", "),
    supportedQueryFormats: layer.supportedQueryFormats,
    supportedOperations: layer.supportedOperations,
  };
}

async function syncGisFeatureLayers(
  params: [string],
  context: coda.SyncExecutionContext,
): Promise<
  coda.SyncFormulaResult<string, string, typeof GisFeatureLayers_Schema>
> {
  let [serviceUrl] = params;
  let normalizedUrl = ArcGISHelper.validateUrl(serviceUrl);

  try {
    let response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`,
    });

    let data = response.body as ArcGISResponse;
    if (!data.layers || !Array.isArray(data.layers)) {
      throw new coda.UserVisibleError("No layers found in this service.");
    }

    let result = data.layers.map((layer, index) =>
      formatLayer(layer as ArcGISLayer, index),
    );

    return {
      result: result,
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError("Failed to fetch feature layers.");
  }
}

export const GisFeatureLayers: coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof GisFeatureLayers_Schema,
  coda.SyncExecutionContext
> = {
  name: "GisFeatureLayers",
  description: "Lists all feature layers in the specified service.",
  identityName: "layerIdentifier",
  schema: GisFeatureLayers_Schema,
  formula: {
    name: "SyncGisFeatureLayers",
    description: "Syncs all feature layers from the specified service.",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "serviceUrl",
        description: "URL of the feature service.",
        required: true,
      }),
    ],
    execute: async (params, context) => {
      let serviceUrl = params[0] as string;
      return syncGisFeatureLayers([serviceUrl], context);
    },
  },
};
