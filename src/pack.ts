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

export const pack = coda.newPack();

pack.addNetworkDomain('arcgis.com');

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
