import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers/arcgis';
import { QueryParameters } from '../types/common';

interface Feature {
  attributes: {
    OBJECTID: number;
    [key: string]: unknown;
  };
}

export const IncrementalServiceFeatures = coda.makeFormula({
  name: 'IncrementalServiceFeatures',
  description: 'Incrementally syncs features from an ArcGIS service based on a timestamp.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Service Name',
      description: 'Name of the ArcGIS service.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Layer Name',
      description: 'Name of the layer within the service.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Time Field',
      description: 'Name of the timestamp field to use for incremental sync.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'Last Sync Time',
      description: 'Timestamp of the last sync (ISO format).',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeSchema({
    type: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        OBJECTID: { type: coda.ValueType.Number },
        ATTRIBUTES: { type: coda.ValueType.String },
        UPDATED: { type: coda.ValueType.String },
      },
      displayProperty: 'OBJECTID',
    }),
  }),
  execute: async function ([serviceName, layerName, timeField, lastSyncTime], context) {
    try {
      const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/${layerName}/FeatureServer/0/query`;
      const params: QueryParameters = {
        f: 'json',
        where: `${timeField} >= '${lastSyncTime}'`,
        outFields: [timeField],
        returnGeometry: false,
        orderByFields: `${timeField} ASC`,
      };
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, params),
      });
      const features = response.body.features || [];
      return features.map((feature: Feature) => ({
        OBJECTID: feature.attributes.OBJECTID,
        ATTRIBUTES: JSON.stringify(feature.attributes),
        UPDATED: feature.attributes[timeField],
      }));
    } catch (error) {
      handleArcGISError(error);
    }
  },
});
