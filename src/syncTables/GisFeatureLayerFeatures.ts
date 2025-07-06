import * as coda from "@codahq/packs-sdk";
import {IFeature} from "@esri/arcgis-rest-request";
import {ArcGISHelper} from "../helpers/arcgis";
import {GisFeatureLayerFeatures_Schema} from "../schemas/GisFeatureLayerFeatures_Schema";
import {getGeometryType, isArcGISFeature} from "../types/schemas";

interface GisFeatureLayerFeature {
  id: string;
  objectId: number;
  globalId: string;
  geometryType: string;
  attributes: string;
  geometry: string;
  hasAttachments: boolean;
  attachmentCount: number;
  lastEditDate: string;
  creationDate: string;
  creator: string;
  editor: string;
}

async function syncGisFeatureLayerFeatures(
  params: [string, string | undefined],
  context: coda.SyncExecutionContext,
): Promise<{result: GisFeatureLayerFeature[]}> {
  const [layerUrl, whereClause] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(layerUrl);

  try {
    const response = await ArcGISHelper.fetchAllPages<IFeature>(
      context,
      `${normalizedUrl}/query`,
      {
        f: "json",
        where: whereClause || "1=1",
        outFields: ["*"],
        returnGeometry: true,
      },
      1000,
    );

    if (!response || response.length === 0) {
      throw new coda.UserVisibleError("No features found in this layer.");
    }

    const features: GisFeatureLayerFeature[] = response
      .filter(isArcGISFeature)
      .map(feature => {
        const objectId = feature.attributes?.OBJECTID;
        const globalId = feature.attributes?.globalid;
        const geometryType = getGeometryType(feature.geometry);
        const attributes = JSON.stringify(feature.attributes);
        const geometry = JSON.stringify(feature.geometry);
        const hasAttachments = feature.attributes?.hasAttachments || false;
        const attachmentCount = feature.attributes?.attachmentCount || 0;
        const lastEditDate = feature.attributes?.last_edited_date
          ? new Date(
              feature.attributes.last_edited_date as string,
            ).toISOString()
          : "";
        const creationDate = feature.attributes?.creation_date
          ? new Date(feature.attributes.creation_date as string).toISOString()
          : "";
        const creator = feature.attributes?.creator || "";
        const editor = feature.attributes?.editor || "";

        return {
          id: `${objectId}`,
          objectId,
          globalId,
          geometryType,
          attributes,
          geometry,
          hasAttachments,
          attachmentCount,
          lastEditDate,
          creationDate,
          creator,
          editor,
        };
      });

    return {
      result: features,
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError("Failed to fetch layer features.");
  }
}

export const GisFeatureLayerFeatures: coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof GisFeatureLayerFeatures_Schema,
  coda.SyncExecutionContext
> = {
  name: "GisFeatureLayerFeatures",
  description: "Lists all features in the specified feature layer.",
  identityName: "featureIdentifier",
  schema: GisFeatureLayerFeatures_Schema,
  formula: {
    name: "SyncGisFeatureLayerFeatures",
    description: "Syncs all features from the specified layer.",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "layerUrl",
        description: "URL of the feature layer.",
        required: true,
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "whereClause",
        description: "SQL where clause to filter features.",
        required: false,
      }),
    ],
    execute: async (params, context) => {
      const layerUrl = params[0] as string;
      const whereClause = params[1] as string | undefined;
      return syncGisFeatureLayerFeatures([layerUrl, whereClause], context);
    },
  },
};
