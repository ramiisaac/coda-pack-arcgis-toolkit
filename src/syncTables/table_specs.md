<!-- src/syncTables/table_specs.md -->

# Pack Tables

## **Dynamic Sync Tables**

### Summary

- **Dynamic_GisFeatureLayerFields**
- **Dynamic_AllGisServices**
- **Dynamic_GisFeatureLayerFeatureGeometry**
- **Dynamic_GisFeatureLayerFeatureAttributes**
- **Dynamic_GisFeatureLayerFeatures**
- **Dynamic_ListAllArcGISServices**
- **Dynamic_GisFeatureLayers**
- **Dynamic_GisRestServicesAggregator**
- **Dynamic_GisRestServicesDirectory**

### Detail

**src/syncTables/Dynamic_GisFeatureLayerFields.ts**

- Name: `Dynamic_GisFeatureLayerFields`
- Description: `Get fields for a feature layer`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, fieldName: string, fieldType: string, fieldLength: number, fieldPrecision: number, fieldDescription: string }[] }`

**src/syncTables/Dynamic_AllGisServices.ts**

- Name: `Dynamic_AllGisServices`
- Description: `Get all GIS services`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, serviceName: string, serviceType: string, serviceUrl: string, description: string, version: string }[] }`

**src/syncTables/Dynamic_GisFeatureLayerFeatureGeometry.ts**

- Name: `Dynamic_GisFeatureLayerFeatureGeometry`
- Description: `Get feature geometry for a feature layer`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, geometryType: string, geometryWKT: string }[] }`

**src/syncTables/Dynamic_GisFeatureLayerFeatureAttributes.ts**

- Name: `Dynamic_GisFeatureLayerFeatureAttributes`
- Description: `Get feature attributes for a feature layer`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, attributeName: string, attributeType: string, attributeLength: number, attributePrecision: number, attributeDescription: string }[] }`

**src/syncTables/Dynamic_GisFeatureLayerFeatures.ts**

- Name: `Dynamic_GisFeatureLayerFeatures`
- Description: `Get features for a feature layer`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, featureId: string, geometry: { type: string, wkt: string }, attributes: { [key: string]: string } }[] }`

**src/syncTables/Dynamic_ListAllArcGISServices.ts**

- Name: `Dynamic_ListAllArcGISServices`
- Description: `List all GIS services`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, serviceName: string, serviceType: string, serviceUrl: string, description: string, version: string }[] }`

## **Sync Tables**

### Summary

- **GisFeatureLayerFields**
- **AllGisServices**
- **GisFeatureLayerFeatureGeometry**
- **GisFeatureLayerFeatureAttributes**
- **GisFeatureLayerFeatures**
- **ListAllArcGISServices**
- **GisFeatureLayers**
- **GisRestServicesAggregator**
- **GisRestServicesDirectory**

### Detail

**src/syncTables/GisFeatureLayerFields.ts**

- Name: `GisFeatureLayerFields`
- Description: `Get fields for a feature layer`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, fieldName: string, fieldType: string, fieldLength: number, fieldPrecision: number, fieldDescription: string }[] }`

**src/syncTables/AllGisServices.ts**

- Name: `AllGisServices`
- Description: `Get all GIS services`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, serviceName: string, serviceType: string, serviceUrl: string, description: string, version: string }[] }`

**src/syncTables/GisFeatureLayerFeatureGeometry.ts**

- Name: `GisFeatureLayerFeatureGeometry`
- Description: `Get feature geometry for a feature layer`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, geometryType: string, geometryWKT: string }[] }`

**src/syncTables/GisFeatureLayerFeatureAttributes.ts**

- Name: `GisFeatureLayerFeatureAttributes`
- Description: `Get feature attributes for a feature layer`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, attributeName: string, attributeType: string, attributeLength: number, attributePrecision: number, attributeDescription: string }[] }`

**src/syncTables/GisFeatureLayerFeatures.ts**

- Name: `GisFeatureLayerFeatures`
- Description: `Get features for a feature layer`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, featureId: string, geometry: { type: string, wkt: string }, attributes: { [key: string]: string } }[] }`

**src/syncTables/ListAllArcGISServices.ts**

- Name: `ListAllArcGISServices`
- Description: `List all GIS services`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, serviceName: string, serviceType: string, serviceUrl: string, description: string, version: string }[] }`

**src/syncTables/GisFeatureLayerFeatureAttributes.ts**

- Name: `GisFeatureLayerFeatureAttributes`
- Description: `Get feature attributes for a feature layer`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, attributeName: string, attributeType: string, attributeLength: number, attributePrecision: number, attributeDescription: string }[] }`

**src/syncTables/GisFeatureLayers.ts**

- Name: `GisFeatureLayers`
- Description: `Get feature layers`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, layerName: string, layerType: string, layerUrl: string, description: string, version: string }[] }`

**src/syncTables/GisRestServicesAggregator.ts**

- Name: `GisRestServicesAggregator`
- Description: `Get aggregated GIS services`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, serviceName: string, serviceType: string, serviceUrl: string, description: string, version: string }[] }`

**src/syncTables/GisRestServicesDirectory.ts**

- Name: `GisRestServicesDirectory`
- Description: `Get directory of GIS services`
- Parameters: `[string, string | undefined]`
- Returns: `{ result: { id: string, serviceName: string, serviceType: string, serviceUrl: string, description: string, version: string }[] }`
