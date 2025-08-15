import * as coda from "@codahq/packs-sdk";
import {IFeature} from "@esri/arcgis-rest-request";
import {ArcGISHelper} from "../helpers/arcgis";
import {GisFeatureLayerFeatureAttributes_Schema} from "../schemas/GisFeatureLayerFeatureAttributes_Schema";

interface GisFeatureLayerFeatureAttribute {
  id: string;
  featureId: number;
  fieldName: string;
  fieldAlias: string;
  fieldType: string;
  fieldValue: any;
  domain: string;
  isNullable: boolean;
  isEditable: boolean;
  length?: number;
  precision?: number;
  scale?: number;
  defaultValue?: any;
  validationRule: string;
  validationMessage: string;
  isSystemMaintained: boolean;
  isRequired: boolean;
  isVisible: boolean;
  modelName: string;
  hasGlobalID: boolean;
  globalIDField: string;
  typeIDField: string;
  relationships: string;
  subtypes: string;
  objectId: number;
}

interface ArcGISField {
  name: string;
  alias?: string;
  type: string;
  domain?: Record<string, any>;
  nullable?: boolean;
  editable?: boolean;
  length?: number;
  precision?: number;
  scale?: number;
  defaultValue?: any;
  validationRule?: string;
  validationMessage?: string;
  isSystemMaintained?: boolean;
  visible?: boolean;
  modelName?: string;
  hasGlobalID?: boolean;
  globalIDField?: string;
  typeIDField?: string;
  relationships?: any[];
  subtypes?: any[];
}

function formatFieldAttribute(
  field: ArcGISField,
  featureId: number,
  value: any,
): GisFeatureLayerFeatureAttribute {
  let {
    name,
    alias = name,
    type,
    domain = {},
    nullable = false,
    editable = false,
    length,
    precision,
    scale,
    defaultValue,
    validationRule = "",
    validationMessage = "",
    isSystemMaintained = false,
    visible = true,
    modelName = "",
    hasGlobalID = false,
    globalIDField = "",
    typeIDField = "",
    relationships = "{}",
    subtypes = "{}",
  } = field;

  return {
    id: `${featureId}_${name}`,
    featureId: featureId,
    fieldName: name,
    fieldAlias: alias,
    fieldType: type,
    fieldValue: value,
    domain: JSON.stringify(domain),
    isNullable: nullable,
    isEditable: editable,
    length: length,
    precision: precision,
    scale: scale,
    defaultValue: defaultValue,
    validationRule: validationRule,
    validationMessage: validationMessage,
    isSystemMaintained: isSystemMaintained,
    isRequired: false,
    isVisible: visible,
    modelName: modelName,
    hasGlobalID: hasGlobalID,
    globalIDField: globalIDField,
    typeIDField: typeIDField,
    relationships: JSON.stringify(relationships),
    subtypes: JSON.stringify(subtypes),
    objectId: featureId,
  };
}

async function syncGisFeatureLayerFeatureAttributes(
  params: [string, string | undefined],
  context: coda.SyncExecutionContext,
): Promise<
  coda.SyncFormulaResult<
    string,
    string,
    typeof GisFeatureLayerFeatureAttributes_Schema
  >
> {
  let [layerUrl, whereClause] = params;
  let normalizedUrl = ArcGISHelper.validateUrl(layerUrl);

  try {
    let layerInfoResponse = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`,
    });

    let layerInfo = layerInfoResponse.body;

    let response = await ArcGISHelper.fetchAllPages<IFeature>(
      context,
      `${normalizedUrl}/query`,
      {
        f: "json",
        where: whereClause || "1=1",
        outFields: ["*"],
        returnGeometry: false,
      },
      1000,
    );

    if (!response || response.length === 0) {
      throw new coda.UserVisibleError("No features found in this layer.");
    }

    // Create a flat list of all attributes
    let attributes: GisFeatureLayerFeatureAttribute[] = [];
    response.forEach(feature => {
      let featureId = feature.attributes?.OBJECTID;
      if (featureId) {
        layerInfo.fields?.forEach((field: ArcGISField) => {
          attributes.push({
            ...formatFieldAttribute(
              field,
              featureId,
              feature.attributes?.[field.name],
            ),
            objectId: featureId,
          });
        });
      }
    });

    return {
      result: attributes,
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError("Failed to fetch layer attributes.");
  }
}

export const GisFeatureLayerFeatureAttributes: coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof GisFeatureLayerFeatureAttributes_Schema,
  coda.SyncExecutionContext
> = {
  name: "GisFeatureLayerFeatureAttributes",
  description:
    "Lists all attributes of features in the specified feature layer.",
  identityName: "featureAttributeIdentifier",
  schema: GisFeatureLayerFeatureAttributes_Schema,
  formula: {
    name: "SyncGisFeatureLayerFeatureAttributes",
    description: "Syncs all feature attributes from the specified layer.",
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
      return syncGisFeatureLayerFeatureAttributes(
        [layerUrl, whereClause],
        context,
      );
    },
  },
};
