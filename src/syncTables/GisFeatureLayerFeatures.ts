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
  let [layerUrl, whereClause] = params;
  let normalizedUrl = ArcGISHelper.validateUrl(layerUrl);

  try {
    let response = await ArcGISHelper.fetchAllPages<IFeature>(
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

    let features: GisFeatureLayerFeature[] = response
      .filter(isArcGISFeature)
      .map(feature => {
        let objectId = feature.attributes?.OBJECTID || 0;
        let globalId = feature.attributes?.globalid || feature.attributes?.GlobalID || '';
        let geometryType = getGeometryType(feature.geometry);
        let attributes = feature.attributes ? JSON.stringify(feature.attributes) : '{}';
        let geometry = feature.geometry ? JSON.stringify(feature.geometry) : '{}';
        let hasAttachments = Boolean(feature.attributes?.hasAttachments);
        let attachmentCount = typeof feature.attributes?.attachmentCount === 'number' 
          ? feature.attributes.attachmentCount 
          : 0;
        let lastEditDate = feature.attributes?.last_edited_date
          ? new Date(
              feature.attributes.last_edited_date as string,
            ).toISOString()
          : "";
        let creationDate = feature.attributes?.creation_date
          ? new Date(feature.attributes.creation_date as string).toISOString()
          : "";
        let creator = feature.attributes?.creator || "";
        let editor = feature.attributes?.editor || "";

        return {
          id: `${objectId}`,
          objectId: objectId,
          globalId: globalId,
          geometryType: geometryType,
          attributes: attributes,
          geometry: geometry,
          hasAttachments: hasAttachments,
          attachmentCount: attachmentCount,
          lastEditDate: lastEditDate,
          creationDate: creationDate,
          creator: creator,
          editor: editor,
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
      let layerUrl = params[0] as string;
      let whereClause = params[1] as string | undefined;
      return syncGisFeatureLayerFeatures([layerUrl, whereClause], context);
    },
  },
};
