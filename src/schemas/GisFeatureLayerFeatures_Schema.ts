import * as coda from "@codahq/packs-sdk";

export const GisFeatureLayerFeatures_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: {type: coda.ValueType.String, required: true},
    objectId: {type: coda.ValueType.Number, required: true},
    globalId: {type: coda.ValueType.String},
    attributes: {
      type: coda.ValueType.Object,
      properties: {},
      allowExtra: true,
    },
    geometry: {
      type: coda.ValueType.Object,
      properties: {
        x: {type: coda.ValueType.Number},
        y: {type: coda.ValueType.Number},
        z: {type: coda.ValueType.Number},
        m: {type: coda.ValueType.Number},
        rings: {
          type: coda.ValueType.Array,
          items: {
            type: coda.ValueType.Array,
            items: {
              type: coda.ValueType.Array,
              items: {type: coda.ValueType.Number},
            },
          },
        },
        paths: {
          type: coda.ValueType.Array,
          items: {
            type: coda.ValueType.Array,
            items: {
              type: coda.ValueType.Array,
              items: {type: coda.ValueType.Number},
            },
          },
        },
        points: {
          type: coda.ValueType.Array,
          items: {
            type: coda.ValueType.Array,
            items: {type: coda.ValueType.Number},
          },
        },
        spatialReference: {
          type: coda.ValueType.Object,
          properties: {
            wkid: {type: coda.ValueType.Number},
            latestWkid: {type: coda.ValueType.Number},
          },
        },
      },
    },
    lastEditDate: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.DateTime,
    },
    creationDate: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.DateTime,
    },
    canUpdate: {type: coda.ValueType.Boolean},
    canDelete: {type: coda.ValueType.Boolean},
    canUpdateGeometry: {type: coda.ValueType.Boolean},
  },
  displayProperty: "objectId",
  idProperty: "id",
  featuredProperties: ["objectId", "globalId", "attributes", "geometry"],
});
