import * as coda from '@codahq/packs-sdk';

export const GisFeatureLayerFeatureGeometrySchema = coda.makeObjectSchema({
  properties: {
    id: { type: coda.ValueType.String, fromKey: 'id', required: true },
    featureId: { type: coda.ValueType.Number, fromKey: 'featureId', required: true },
    geometryType: { type: coda.ValueType.String, fromKey: 'geometryType', required: true },
    coordinates: { type: coda.ValueType.String, fromKey: 'coordinates' },
    spatialReference: { 
      type: coda.ValueType.Object,
      properties: {
        wkid: { type: coda.ValueType.Number },
        latestWkid: { type: coda.ValueType.Number },
        vcsWkid: { type: coda.ValueType.Number },
        latestVcsWkid: { type: coda.ValueType.Number },
        wkt: { type: coda.ValueType.String },
      },
    },
    hasM: { type: coda.ValueType.Boolean, fromKey: 'hasM' },
    hasZ: { type: coda.ValueType.Boolean, fromKey: 'hasZ' },
    area: { type: coda.ValueType.Number, fromKey: 'area' },
    length: { type: coda.ValueType.Number, fromKey: 'length' },
    extent: {
      type: coda.ValueType.Object,
      properties: {
        xmin: { type: coda.ValueType.Number },
        ymin: { type: coda.ValueType.Number },
        xmax: { type: coda.ValueType.Number },
        ymax: { type: coda.ValueType.Number },
        zmin: { type: coda.ValueType.Number },
        zmax: { type: coda.ValueType.Number },
        mmin: { type: coda.ValueType.Number },
        mmax: { type: coda.ValueType.Number },
      },
    },
    centroid: {
      type: coda.ValueType.Object,
      properties: {
        x: { type: coda.ValueType.Number },
        y: { type: coda.ValueType.Number },
        z: { type: coda.ValueType.Number },
        m: { type: coda.ValueType.Number },
      },
    },
    isSimple: { type: coda.ValueType.Boolean, fromKey: 'isSimple' },
    isValid: { type: coda.ValueType.Boolean, fromKey: 'isValid' },
    validationError: { type: coda.ValueType.String, fromKey: 'validationError' },
    topologicalRelationships: { type: coda.ValueType.String, fromKey: 'topologicalRelationships' },
    bufferDistance: { type: coda.ValueType.Number, fromKey: 'bufferDistance' },
    convexHull: { type: coda.ValueType.String, fromKey: 'convexHull' },
    densifyFactor: { type: coda.ValueType.Number, fromKey: 'densifyFactor' },
    generalizeFactor: { type: coda.ValueType.Number, fromKey: 'generalizeFactor' },
    maxAllowableOffset: { type: coda.ValueType.Number, fromKey: 'maxAllowableOffset' },
  },
  displayProperty: 'geometryType',
  idProperty: 'id',
  featuredProperties: ['featureId', 'geometryType', 'coordinates', 'spatialReference'],
}); 