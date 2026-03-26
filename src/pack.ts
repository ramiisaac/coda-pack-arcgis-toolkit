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
pack.addFormula(AnalyzeRanges as any);
pack.addFormula(AnalyzeTimeField as any);
pack.addFormula(CalculateAverage as any);
pack.addFormula(CalculateStats as any);
pack.addFormula(CountFieldValues as any);

// Service and data discovery formulas
pack.addFormula(AvailableServices as any);
pack.addFormula(GetFeatureLayers as any);
pack.addFormula(GetFieldValues as any);
pack.addFormula(GetRecordCount as any);
pack.addFormula(InspectService as any);
pack.addFormula(ListFeatureLayers as any);

// Spatial and query formulas
pack.addFormula(FindNearest as any);
pack.addFormula(QueryFeatures as any);
pack.addFormula(SpatialQuery as any);

// Parcel lookup formulas
pack.addFormula(GetParcels as any);
pack.addFormula(LookupParcelByAddress as any);
pack.addFormula(LookupParcelByAPN as any);
pack.addFormula(LookupParcelByOwner as any);

// Advanced service features
pack.addFormula(GetServiceFeatures as any);
pack.addFormula(IncrementalServiceFeatures as any);

// Sync tables for data synchronization
pack.addSyncTable(AllGisServices as any);
pack.addSyncTable(GisRestServicesDirectory as any);
pack.addSyncTable(GisFeatureLayerFeatureAttributes as any);
pack.addSyncTable(GisFeatureLayerFeatureGeometry as any);
pack.addSyncTable(GisFeatureLayerFeatures as any);
pack.addSyncTable(GisFeatureLayerFields as any);
pack.addSyncTable(GisFeatureLayers as any);
pack.addSyncTable(GisRestServicesAggregator as any);
pack.addSyncTable(ListAllArcGISServices as any);

export default pack;
