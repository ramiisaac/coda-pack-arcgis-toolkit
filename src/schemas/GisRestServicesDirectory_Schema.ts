import * as coda from "@codahq/packs-sdk";

export const GisRestServicesDirectory_Schema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    id: {type: coda.ValueType.String, required: true},
    name: {type: coda.ValueType.String, required: true},
    type: {type: coda.ValueType.String, required: true},
    url: {type: coda.ValueType.String, required: true},
    description: {type: coda.ValueType.String},
    status: {type: coda.ValueType.String},
    lastUpdated: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.DateTime,
    },
    totalServices: {type: coda.ValueType.Number},
    activeServices: {type: coda.ValueType.Number},
    inactiveServices: {type: coda.ValueType.Number},
    serviceTypes: {
      type: coda.ValueType.Array,
      items: {type: coda.ValueType.String},
    },
    categories: {
      type: coda.ValueType.Array,
      items: {type: coda.ValueType.String},
    },
    tags: {
      type: coda.ValueType.Array,
      items: {type: coda.ValueType.String},
    },
    metadata: {type: coda.ValueType.String},
    authentication: {
      type: coda.ValueType.Object,
      properties: {
        type: {type: coda.ValueType.String},
        required: {type: coda.ValueType.Boolean},
        methods: {
          type: coda.ValueType.Array,
          items: {type: coda.ValueType.String},
        },
      },
    },
    usage: {
      type: coda.ValueType.Object,
      properties: {
        totalRequests: {type: coda.ValueType.Number},
        averageResponseTime: {type: coda.ValueType.Number},
        lastAccessDate: {
          type: coda.ValueType.String,
          codaType: coda.ValueHintType.DateTime,
        },
        activeUsers: {type: coda.ValueType.Number},
      },
    },
    settings: {
      type: coda.ValueType.Object,
      properties: {
        maxRecordCount: {type: coda.ValueType.Number},
        supportedFormats: {
          type: coda.ValueType.Array,
          items: {type: coda.ValueType.String},
        },
        defaultFormat: {type: coda.ValueType.String},
        cacheEnabled: {type: coda.ValueType.Boolean},
        cacheDuration: {type: coda.ValueType.Number},
      },
    },
    contact: {
      type: coda.ValueType.Object,
      properties: {
        name: {type: coda.ValueType.String},
        email: {type: coda.ValueType.String},
        phone: {type: coda.ValueType.String},
        organization: {type: coda.ValueType.String},
      },
    },
  },
  displayProperty: "name",
  idProperty: "id",
  featuredProperties: [
    "name",
    "type",
    "url",
    "status",
    "totalServices",
    "activeServices",
  ],
});

export type GisRestServiceDirectoryResult = coda.SchemaType<
  typeof GisRestServicesDirectory_Schema
>;
