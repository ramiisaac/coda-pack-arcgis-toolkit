import * as coda from '@codahq/packs-sdk';

// Authentication
import { GetToken, RefreshToken, ValidateToken } from './auth/authentication';

// Cards
import { ParcelCard } from './cards/ParcelCard';
import { ParcelTaxHistoryCard } from './cards/ParcelTaxHistoryCard';
import { SalesHistoryCard } from './cards/SalesHistoryCard';

// Formulas
import { AnalyzeRanges } from './formulas/AnalyzeRanges';
import { AnalyzeTimeField } from './formulas/AnalyzeTimeField';
import { AvailableServices } from './formulas/AvailableServices';
import { CalculateAverage } from './formulas/CalculateAverage';
import { CalculateStats } from './formulas/CalculateStats';
import { CountFieldValues } from './formulas/CountFieldValues';
import { FindNearest } from './formulas/FindNearest';
import { GetFieldValues } from './formulas/GetFieldValues';
import { GetRecordCount } from './formulas/GetRecordCount';
import { IncrementalServiceFeatures } from './formulas/IncrementalServiceFeatures';
import { InspectService } from './formulas/InspectService';
import { ListAllArcGISServices } from './formulas/ListAllArcGISServices';
import { ListFeatureLayers } from './formulas/ListFeatureLayers';
import { LookupParcelByAPN, LookupParcelByAddress, LookupParcelByOwner } from './formulas/Lookups';
import { QueryFeatures } from './formulas/QueryFeatures';
import { ServiceFeatures } from './formulas/ServiceFeatures';
import { SpatialQuery } from './formulas/SpatialQuery';

// Sync Tables
import { AllGisServices } from './syncTables/AllGisServices';
import { GisFeatureLayerFeatureAttributes } from './syncTables/GisFeatureLayerFeatureAttributes';
import { GisFeatureLayerFeatureGeometry } from './syncTables/GisFeatureLayerFeatureGeometry';
import { GisFeatureLayerFeatures } from './syncTables/GisFeatureLayerFeatures';
import { GisFeatureLayerFields } from './syncTables/GisFeatureLayerFields';
import { GisFeatureLayers } from './syncTables/GisFeatureLayers';
import { GisRestServicesAggregator } from './syncTables/GisRestServicesAggregator';
import { GisRestServicesDirectory } from './syncTables/GisRestServicesDirectory';

export const pack = coda.newPack();

// Network domain
pack.addNetworkDomain('arcgis.com');

// Authentication
pack.setUserAuthentication({
  type: coda.AuthenticationType.OAuth2,
  authorizationUrl: "https://www.arcgis.com/sharing/rest/oauth2/authorize",
  tokenUrl: "https://www.arcgis.com/sharing/rest/oauth2/token",
  scopes: ["openid", "profile"],
  additionalParams: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "client_id",
      description: "Your ArcGIS client ID",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "client_secret",
      description: "Your ArcGIS client secret",
    }),
  ],
});

// Formulas
pack.addFormula(GetToken);
pack.addFormula(RefreshToken);
pack.addFormula(ValidateToken);
pack.addFormula(AnalyzeRanges);
pack.addFormula(AnalyzeTimeField);
pack.addFormula(CalculateAverage);
pack.addFormula(CalculateStats);
pack.addFormula(CountFieldValues);
pack.addFormula(GetFieldValues);
pack.addFormula(GetRecordCount);
pack.addFormula(SpatialQuery);
pack.addFormula(AvailableServices);
pack.addFormula(ServiceFeatures);
pack.addFormula(IncrementalServiceFeatures);
pack.addFormula(ListFeatureLayers);
pack.addFormula(ListAllArcGISServices);
pack.addFormula(FindNearest);
pack.addFormula(InspectService);
pack.addFormula(QueryFeatures);
pack.addFormula(LookupParcelByAPN);
pack.addFormula(LookupParcelByAddress);
pack.addFormula(LookupParcelByOwner);

// Cards
pack.addFormula(ParcelCard);
pack.addFormula(ParcelTaxHistoryCard);
pack.addFormula(SalesHistoryCard);


// Sync Tables with proper type checking
pack.addSyncTable(AllGisServices);
pack.addSyncTable(GisRestServicesDirectory);
pack.addSyncTable(GisFeatureLayers);
pack.addSyncTable(GisFeatureLayerFields);
pack.addSyncTable(GisFeatureLayerFeatures);
pack.addSyncTable(GisFeatureLayerFeatureAttributes);
pack.addSyncTable(GisFeatureLayerFeatureGeometry);
pack.addSyncTable(GisRestServicesAggregator);
