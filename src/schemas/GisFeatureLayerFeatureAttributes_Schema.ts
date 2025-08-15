import * as coda from "@codahq/packs-sdk";

export const GisFeatureLayerFeatureAttributes_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: {type: coda.ValueType.String, required: true},
    featureId: {type: coda.ValueType.Number, required: true},
    objectId: {type: coda.ValueType.Number, required: true},
    globalId: {type: coda.ValueType.String},
    attributes: {
      type: coda.ValueType.Object,
      properties: {},
      allowExtra: true,
    },
    lastEditDate: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.DateTime,
    },
    creationDate: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.DateTime,
    },
    editor: {type: coda.ValueType.String},
    creator: {type: coda.ValueType.String},
    editSummary: {type: coda.ValueType.String},
    isEditable: {type: coda.ValueType.Boolean},
    isDeleted: {type: coda.ValueType.Boolean},
    domain: {
      type: coda.ValueType.Object,
      properties: {
        type: {type: coda.ValueType.String},
        name: {type: coda.ValueType.String},
        codedValues: {
          type: coda.ValueType.Array,
          items: {
            type: coda.ValueType.Object,
            properties: {
              name: {type: coda.ValueType.String},
              code: {type: coda.ValueType.String},
            },
          },
        },
      },
    },
  },
  displayProperty: "objectId",
  idProperty: "id",
  featuredProperties: ["objectId", "globalId", "attributes", "lastEditDate"],
});
