import { DatabaseManager } from './database';
import { EndpointManager } from './endpoints';
import { ErrorCodes, InspectorError } from './errors';
import { ServiceMetadata } from '../types/index';

export class EndpointDiscovery {
  private constructor() {}

  private static instance: EndpointDiscovery;
  private dbManager: DatabaseManager;
  private endpointManager: EndpointManager;

  public static getInstance(): EndpointDiscovery {
    if (!EndpointDiscovery.instance) {
      EndpointDiscovery.instance = new EndpointDiscovery();
      EndpointDiscovery.instance.dbManager = DatabaseManager.getInstance();
      EndpointDiscovery.instance.endpointManager = EndpointManager.getInstance();
    }
    return EndpointDiscovery.instance;
  }

  public async discoverEndpoints(url: string): Promise<ServiceMetadata[]> {
    try {
      const endpoints: ServiceMetadata[] = [];
      const serviceInfo = await this.endpointManager.getServiceInfo(url);

      if (serviceInfo.type === 'MapServer') {
        const mapServiceInfo = await this.endpointManager.getMapServiceInfo(url);
        const wmsCapabilities = await this.endpointManager.getWmsCapabilities(url);
        endpoints.push({
          id: url,
          url: url,
          name: mapServiceInfo.name,
          type: 'MapServer',
          lastChecked: new Date().toISOString(),
          isHealthy: true,
          capabilities: {
            wms: wmsCapabilities
          }
        });
      }

      if (serviceInfo.type === 'FeatureServer') {
        const featureServiceInfo = await this.endpointManager.getFeatureServiceInfo(url);
        const wfsCapabilities = await this.endpointManager.getWfsCapabilities(url);
        endpoints.push({
          id: url,
          url: url,
          name: serviceInfo.name,
          type: 'FeatureServer',
          lastChecked: new Date().toISOString(),
          isHealthy: true,
          capabilities: {
            wfs: wfsCapabilities,
            ...featureServiceInfo
          }
        });
      }

      if (serviceInfo.type === 'Portal') {
        endpoints.push({
          id: url,
          url: url,
          name: serviceInfo.name,
          type: 'Portal',
          lastChecked: new Date().toISOString(),
          isHealthy: true,
          portalInfo: serviceInfo
        });
      }

      for (const endpoint of endpoints) {
        await this.dbManager.saveService(endpoint);
      }

      return endpoints;
    } catch (error) {
      throw new InspectorError(ErrorCodes.DISCOVERY, 'Failed to discover endpoints', error as Error);
    }
  }
} 