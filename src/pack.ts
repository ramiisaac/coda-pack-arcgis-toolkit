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
type FormulaInput = Parameters<typeof pack.addFormula>[0];
type SyncTableInput = Parameters<typeof pack.addSyncTable>[0];

pack.addFormula(AnalyzeRanges as unknown as FormulaInput);
pack.addFormula(AnalyzeTimeField as unknown as FormulaInput);
pack.addFormula(CalculateAverage as unknown as FormulaInput);
pack.addFormula(CalculateStats as unknown as FormulaInput);
pack.addFormula(CountFieldValues as unknown as FormulaInput);

// Service and data discovery formulas
pack.addFormula(AvailableServices as unknown as FormulaInput);
pack.addFormula(GetFeatureLayers as unknown as FormulaInput);
pack.addFormula(GetFieldValues as unknown as FormulaInput);
pack.addFormula(GetRecordCount as unknown as FormulaInput);
pack.addFormula(InspectService as unknown as FormulaInput);
pack.addFormula(ListFeatureLayers as unknown as FormulaInput);

// Spatial and query formulas
pack.addFormula(FindNearest as unknown as FormulaInput);
pack.addFormula(QueryFeatures as unknown as FormulaInput);
pack.addFormula(SpatialQuery as unknown as FormulaInput);

// Parcel lookup formulas
pack.addFormula(GetParcels as unknown as FormulaInput);
pack.addFormula(LookupParcelByAddress as unknown as FormulaInput);
pack.addFormula(LookupParcelByAPN as unknown as FormulaInput);
pack.addFormula(LookupParcelByOwner as unknown as FormulaInput);

// Advanced service features
pack.addFormula(GetServiceFeatures as unknown as FormulaInput);
pack.addFormula(IncrementalServiceFeatures as unknown as FormulaInput);

// Sync tables for data synchronization
pack.addSyncTable(AllGisServices as unknown as SyncTableInput);
pack.addSyncTable(GisRestServicesDirectory as unknown as SyncTableInput);
pack.addSyncTable(
  GisFeatureLayerFeatureAttributes as unknown as SyncTableInput,
);
pack.addSyncTable(GisFeatureLayerFeatureGeometry as unknown as SyncTableInput);
pack.addSyncTable(GisFeatureLayerFeatures as unknown as SyncTableInput);
pack.addSyncTable(GisFeatureLayerFields as unknown as SyncTableInput);
pack.addSyncTable(GisFeatureLayers as unknown as SyncTableInput);
pack.addSyncTable(GisRestServicesAggregator as unknown as SyncTableInput);
pack.addSyncTable(ListAllArcGISServices as unknown as SyncTableInput);

export default pack;
