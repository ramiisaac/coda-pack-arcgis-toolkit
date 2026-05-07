import * as coda from "@codahq/packs-sdk";
import {IFeature} from "@esri/arcgis-rest-request";
import {ArcGISHelper} from "../helpers/arcgis";
import {GisFeatureLayerFeatures_Schema} from "../schemas/GisFeatureLayerFeatures_Schema";
import {getGeometryType, isArcGISFeature} from "../types/schemas";

function stringOrEmpty(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return "";
}

function toIsoDate(value: unknown): string {
  if (typeof value !== "string" && typeof value !== "number") return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString();
}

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
  [layerUrl, whereClause]: [string, string | undefined],
  context: coda.SyncExecutionContext,
): Promise<{result: GisFeatureLayerFeature[]}> {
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
        let attrs = feature.attributes;
        let objectId = typeof attrs?.OBJECTID === "number" ? attrs.OBJECTID : 0;
        let globalId = stringOrEmpty(attrs?.globalid ?? attrs?.GlobalID);
        let geometryType = getGeometryType(feature.geometry);
        let attributes = attrs ? JSON.stringify(attrs) : "{}";
        let geometry = feature.geometry
          ? JSON.stringify(feature.geometry)
          : "{}";
        let hasAttachments = Boolean(attrs?.hasAttachments);
        let attachmentCount =
          typeof attrs?.attachmentCount === "number"
            ? attrs.attachmentCount
            : 0;
        let lastEditDate = toIsoDate(attrs?.last_edited_date);
        let creationDate = toIsoDate(attrs?.creation_date);
        let creator = stringOrEmpty(attrs?.creator);
        let editor = stringOrEmpty(attrs?.editor);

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

export const GisFeatureLayerFeatures = {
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
        optional: true,
      }),
    ],
    execute: async (
      [layerUrl, whereClause]: [string, string?],
      context: coda.SyncExecutionContext,
    ) => {
      return syncGisFeatureLayerFeatures([layerUrl, whereClause], context);
    },
  },
};
