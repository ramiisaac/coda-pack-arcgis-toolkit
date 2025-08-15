/**
 * ArcGIS REST Services Coda Pack
 * 
 * This pack provides comprehensive integration with ArcGIS REST Services,
 * enabling users to access, visualize, and analyze geospatial data directly
 * within Coda documents.
 * 
 * Features:
 * - Sync tables for various ArcGIS service types
 * - Formulas for data analysis and querying
 * - Support for spatial queries and calculations
 * - Parcel lookup and analysis tools
 */

import * as coda from "@codahq/packs-sdk";

import {AllGisServices} from "./syncTables/AllGisServices";
import {GisFeatureLayerFeatureAttributes} from "./syncTables/GisFeatureLayerFeatureAttributes";
import {GisFeatureLayerFeatureGeometry} from "./syncTables/GisFeatureLayerFeatureGeometry";
import {GisFeatureLayerFeatures} from "./syncTables/GisFeatureLayerFeatures";
import {GisFeatureLayerFields} from "./syncTables/GisFeatureLayerFields";
import {GisFeatureLayers} from "./syncTables/GisFeatureLayers";
import {GisRestServicesAggregator} from "./syncTables/GisRestServicesAggregator";
import {GisRestServicesDirectory} from "./syncTables/GisRestServicesDirectory";
import {ListAllArcGISServices} from "./syncTables/ListAllArcGISServices";

import {AnalyzeRanges} from "./formulas/AnalyzeRanges";
import {AnalyzeTimeField} from "./formulas/AnalyzeTimeField";
import {AvailableServices} from "./formulas/AvailableServices";
import {CalculateAverage} from "./formulas/CalculateAverage";
import {CalculateStats} from "./formulas/CalculateStats";
import {CountFieldValues} from "./formulas/CountFieldValues";
import {FindNearest} from "./formulas/FindNearest";
import {GetFeatureLayers} from "./formulas/GetFeatureLayers";
import {GetFieldValues} from "./formulas/GetFieldValues";
import {GetParcels} from "./formulas/GetParcels";
import {GetRecordCount} from "./formulas/GetRecordCount";
import {IncrementalServiceFeatures} from "./formulas/IncrementalServiceFeatures";
import {InspectService} from "./formulas/InspectService";
import {ListFeatureLayers} from "./formulas/ListFeatureLayers";
import {LookupParcelByAddress} from "./formulas/LookupParcelByAddress";
import {LookupParcelByAPN} from "./formulas/LookupParcelByAPN";
import {LookupParcelByOwner} from "./formulas/LookupParcelByOwner";
import {QueryFeatures} from "./formulas/QueryFeatures";
import {GetServiceFeatures} from "./formulas/ServiceFeatures";
import {SpatialQuery} from "./formulas/SpatialQuery";

export const pack = coda.newPack();

// Network domain for ArcGIS services
pack.addNetworkDomain("arcgis.com");

// Analysis and calculation formulas
pack.addFormula(AnalyzeRanges);
pack.addFormula(AnalyzeTimeField);
pack.addFormula(CalculateAverage);
pack.addFormula(CalculateStats);
pack.addFormula(CountFieldValues);

// Service and data discovery formulas
pack.addFormula(AvailableServices);
pack.addFormula(GetFeatureLayers);
pack.addFormula(GetFieldValues);
pack.addFormula(GetRecordCount);
pack.addFormula(InspectService);
pack.addFormula(ListFeatureLayers);

// Spatial and query formulas
pack.addFormula(FindNearest);
pack.addFormula(QueryFeatures);
pack.addFormula(SpatialQuery);

// Parcel lookup formulas
pack.addFormula(GetParcels);
pack.addFormula(LookupParcelByAddress);
pack.addFormula(LookupParcelByAPN);
pack.addFormula(LookupParcelByOwner);

// Advanced service features
pack.addFormula(GetServiceFeatures);
pack.addFormula(IncrementalServiceFeatures);

// Sync tables for data synchronization
pack.addSyncTable(AllGisServices);
pack.addSyncTable(GisRestServicesDirectory);
pack.addSyncTable(GisFeatureLayerFeatureAttributes);
pack.addSyncTable(GisFeatureLayerFeatureGeometry);
pack.addSyncTable(GisFeatureLayerFeatures);
pack.addSyncTable(GisFeatureLayerFields);
pack.addSyncTable(GisFeatureLayers);
pack.addSyncTable(GisRestServicesAggregator);
pack.addSyncTable(ListAllArcGISServices);

export default pack;
