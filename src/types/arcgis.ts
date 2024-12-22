import { IFeature, IPoint, IPolygon, IPolyline } from '@esri/arcgis-rest-request';

export type ArcGISGeometry = IPoint | IPolygon | IPolyline;

export interface ArcGISFeatureAttributes {
  OBJECTID: number;
  [key: string]: any;
}

export interface ArcGISFeature extends IFeature {
  geometry: ArcGISGeometry;
  attributes: ArcGISFeatureAttributes;
}

export function isArcGISGeometry(geometry: any): geometry is ArcGISGeometry {
  return (
    geometry &&
    (('x' in geometry && 'y' in geometry) ||
      ('rings' in geometry && Array.isArray(geometry.rings)) ||
      ('paths' in geometry && Array.isArray(geometry.paths)))
  );
}

export function isArcGISFeatureAttributes(attributes: any): attributes is ArcGISFeatureAttributes {
  return (
    attributes && typeof attributes === 'object' && 'OBJECTID' in attributes && typeof attributes.OBJECTID === 'number'
  );
}

export function isArcGISFeature(feature: any): feature is ArcGISFeature {
  return (
    feature &&
    typeof feature === 'object' &&
    'geometry' in feature &&
    isArcGISGeometry(feature.geometry) &&
    'attributes' in feature &&
    isArcGISFeatureAttributes(feature.attributes)
  );
}

export function getGeometryType(geometry: ArcGISGeometry): string {
  if ('x' in geometry && 'y' in geometry) {
    return 'Point';
  }
  if ('rings' in geometry) {
    return 'Polygon';
  }
  if ('paths' in geometry) {
    return 'Polyline';
  }
  return '';
}

export function getGeometryCoordinates(geometry: ArcGISGeometry): any[] {
  if ('x' in geometry && 'y' in geometry) {
    return [geometry.x, geometry.y];
  }
  if ('rings' in geometry) {
    return geometry.rings;
  }
  if ('paths' in geometry) {
    return geometry.paths;
  }
  return [];
}

export interface ArcGISField {
  name: string;
  alias?: string;
  type: string;
  domain?: Record<string, any>;
  nullable?: boolean;
  editable?: boolean;
}
