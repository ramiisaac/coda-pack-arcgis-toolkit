import { AuthManager } from './auth';
import { DatabaseManager } from './database';
import { errorHandler } from './errors';

export enum EndpointType {
  FeatureLayer = 'FeatureLayer',
  MapService = 'MapService',
  PortalItem = 'PortalItem',
  WMSService = 'WMSService',
  WFSService = 'WFSService',
  RESTService = 'RESTService'
}

export interface EndpointMetadata {
  id: string;
  url: string;
  type: EndpointType;
  name?: string;
  description?: string;
  version?: string;
  capabilities?: string[];
  fields?: unknown[];
  spatialReference?: unknown;
  extent?: unknown;
  drawingInfo?: unknown;
  relationships?: unknown[];
  timeInfo?: unknown;
  hasAttachments?: boolean;
  hasM?: boolean;
  hasZ?: boolean;
  allowGeometryUpdates?: boolean;
  lastModified?: Date;
}

export class EndpointManager {
  private static instance: EndpointManager;
  private authManager = AuthManager.getInstance();
  private dbManager = DatabaseManager.getInstance();

  private constructor() {}

  static getInstance(): EndpointManager {
    if (!this.instance) {
      this.instance = new EndpointManager();
    }
    return this.instance;
  }

  async getEndpointMetadata(url: string): Promise<EndpointMetadata> {
    try {
      // Try to get from cache first
      const cached = await this.dbManager.getService(url);
      if (cached) {
        return this.transformToEndpointMetadata(cached);
      }

      // Get auth token if needed
      const token = await this.authManager.getToken(url);
      const headers: Record<string, string> = {
        'Accept': 'application/json'
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      // Fetch metadata
      const response = await fetch(`${url}?f=json`, { headers });
      if (!response.ok) {
        throw new Error(`Failed to fetch endpoint metadata: ${response.statusText}`);
      }

      const data = await response.json();
      const metadata = this.parseEndpointMetadata(url, data);

      // Cache the result
      await this.dbManager.saveService({
        id: metadata.id,
        url: metadata.url,
        name: metadata.name || '',
        category: metadata.type,
        version: metadata.version,
        serviceType: metadata.type,
        description: metadata.description,
        lastChecked: Date.now(),
        isHealthy: true,
        responseTime: response.headers.get('X-Response-Time') ? 
          parseInt(response.headers.get('X-Response-Time')!) : undefined
      });

      return metadata;
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  private parseEndpointMetadata(url: string, data: unknown): EndpointMetadata {
    const type = this.determineEndpointType(data);
    const id = this.generateEndpointId(url, type);

    const metadata: EndpointMetadata = {
      id,
      url,
      type,
      name: data.name,
      description: data.description,
      version: data.currentVersion?.toString(),
      capabilities: data.capabilities?.split(',').map((c: string) => c.trim()),
      fields: data.fields,
      spatialReference: data.spatialReference,
      extent: data.extent,
      drawingInfo: data.drawingInfo,
      relationships: data.relationships,
      timeInfo: data.timeInfo,
      hasAttachments: data.hasAttachments,
      hasM: data.hasM,
      hasZ: data.hasZ,
      allowGeometryUpdates: data.allowGeometryUpdates,
      lastModified: data.lastModified ? new Date(data.lastModified) : undefined
    };

    return metadata;
  }

  private determineEndpointType(data: unknown): EndpointType {
    if (data.type === 'Feature Layer') {
      return EndpointType.FeatureLayer;
    }
    if (data.mapName || data.mapServer) {
      return EndpointType.MapService;
    }
    if (data.itemId || data.portal) {
      return EndpointType.PortalItem;
    }
    if (data.wmsVersion || data.getCapabilities) {
      return EndpointType.WMSService;
    }
    if (data.wfsVersion || data.getFeature) {
      return EndpointType.WFSService;
    }
    return EndpointType.RESTService;
  }

  private generateEndpointId(url: string, type: EndpointType): string {
    return `${type.toLowerCase()}_${Buffer.from(url).toString('base64')}`;
  }

  private transformToEndpointMetadata(service: unknown): EndpointMetadata {
    return {
      id: service.id,
      url: service.url,
      type: service.serviceType as EndpointType,
      name: service.name,
      description: service.description,
      version: service.version
    };
  }

  // Feature Layer specific methods
  async getFeatureLayerInfo(url: string): Promise<any> {
    try {
      const metadata = await this.getEndpointMetadata(url);
      if (metadata.type !== EndpointType.FeatureLayer) {
        throw new Error('Endpoint is not a Feature Layer');
      }
      return metadata;
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  // Map Service specific methods
  async getMapServiceInfo(url: string): Promise<any> {
    try {
      const metadata = await this.getEndpointMetadata(url);
      if (metadata.type !== EndpointType.MapService) {
        throw new Error('Endpoint is not a Map Service');
      }
      return metadata;
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  // Portal Item specific methods
  async getPortalItemInfo(url: string): Promise<any> {
    try {
      const metadata = await this.getEndpointMetadata(url);
      if (metadata.type !== EndpointType.PortalItem) {
        throw new Error('Endpoint is not a Portal Item');
      }
      return metadata;
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  // WMS/WFS specific methods
  async getWMSCapabilities(url: string): Promise<any> {
    try {
      const response = await fetch(`${url}?service=WMS&request=GetCapabilities`);
      if (!response.ok) {
        throw new Error(`Failed to fetch WMS capabilities: ${response.statusText}`);
      }
      const text = await response.text();
      // Parse XML response
      return text;
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  async getWFSCapabilities(url: string): Promise<any> {
    try {
      const response = await fetch(`${url}?service=WFS&request=GetCapabilities`);
      if (!response.ok) {
        throw new Error(`Failed to fetch WFS capabilities: ${response.statusText}`);
      }
      const text = await response.text();
      // Parse XML response
      return text;
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }
}

export default EndpointManager.getInstance(); 