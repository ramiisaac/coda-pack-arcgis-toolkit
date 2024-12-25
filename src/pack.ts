import * as coda from '@codahq/packs-sdk';

import { AllGisServices } from './syncTables/AllGisServices';
import { GisFeatureLayerFeatureAttributes } from './syncTables/GisFeatureLayerFeatureAttributes';
import { GisFeatureLayerFeatureGeometry } from './syncTables/GisFeatureLayerFeatureGeometry';
import { GisFeatureLayerFeatures } from './syncTables/GisFeatureLayerFeatures';
import { GisFeatureLayerFields } from './syncTables/GisFeatureLayerFields';
import { GisFeatureLayers } from './syncTables/GisFeatureLayers';
import { GisRestServicesAggregator } from './syncTables/GisRestServicesAggregator';
import { GisRestServicesDirectory } from './syncTables/GisRestServicesDirectory';
import { ListAllArcGISServices } from './syncTables/ListAllArcGISServices';

import { AnalyzeRanges } from './formulas/AnalyzeRanges';
// import { AnalyzeTimeField } from './formulas/AnalyzeTimeField';
// import { AvailableServices } from './formulas/AvailableServices';
// import { CalculateAverage } from './formulas/CalculateAverage';
// import { CalculateStats } from './formulas/CalculateStats';
// import { CountFieldValues } from './formulas/CountFieldValues';
// import { FindNearest } from './formulas/FindNearest';
// import { GetFeatureLayers } from './formulas/GetFeatureLayers';
// import { GetFieldValues } from './formulas/GetFieldValues';
// import { GetParcel } from './formulas/GetParcel';
// import { GetParcels } from './formulas/GetParcels';
// import { GetRecordCount } from './formulas/GetRecordCount';
// import { IncrementalServiceFeatures } from './formulas/IncrementalServiceFeatures';

export const pack = coda.newPack();

pack.addNetworkDomain('arcgis.com');

pack.addFormula(AnalyzeRanges);
// pack.addFormula(AnalyzeTimeField);
// pack.addFormula(AvailableServices);
// pack.addFormula(CalculateAverage);
// pack.addFormula(CalculateStats);
// pack.addFormula(CountFieldValues);
// pack.addFormula(FindNearest);
// pack.addFormula(GetFeatureLayers);
// pack.addFormula(GetFieldValues);
// pack.addFormula(GetParcel);
// pack.addFormula(GetParcels);
// pack.addFormula(GetRecordCount);
// pack.addFormula(IncrementalServiceFeatures);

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
