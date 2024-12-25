import { ErrorCodes, InspectorError } from '../errors/';
import { request, RequestOptions } from './http';
import { ServiceCapabilities, ServiceInfo } from './types';

export class EndpointManager {
  private constructor() {}

  private static instance: EndpointManager;

  public static getInstance(): EndpointManager {
    if (!EndpointManager.instance) {
      EndpointManager.instance = new EndpointManager();
    }
    return EndpointManager.instance;
  }

  public async getServiceInfo(url: string): Promise<ServiceInfo> {
    try {
      const options: RequestOptions = {
        url: `${url}?f=json`,
        method: 'GET'
      };
      const response = await request(options);
      const data = await response.json();
      return data as ServiceInfo;
    } catch (error) {
      throw new InspectorError(ErrorCodes.HTTP, 'Failed to get service info', error as Error);
    }
  }

  public async getMapServiceInfo(url: string): Promise<ServiceInfo> {
    try {
      const serviceInfo = await this.getServiceInfo(url);
      return {
        name: serviceInfo.name,
        type: serviceInfo.type,
        url: url,
        description: serviceInfo.description
      };
    } catch (error) {
      throw new InspectorError(ErrorCodes.HTTP, 'Failed to get map service info', error as Error);
    }
  }

  public async getWmsCapabilities(url: string): Promise<string> {
    try {
      const options: RequestOptions = {
        url: `${url}?service=WMS&request=GetCapabilities`,
        method: 'GET'
      };
      const response = await request(options);
      return await response.text();
    } catch (error) {
      throw new InspectorError(ErrorCodes.HTTP, 'Failed to get WMS capabilities', error as Error);
    }
  }

  public async getWfsCapabilities(url: string): Promise<string> {
    try {
      const options: RequestOptions = {
        url: `${url}?service=WFS&request=GetCapabilities`,
        method: 'GET'
      };
      const response = await request(options);
      return await response.text();
    } catch (error) {
      throw new InspectorError(ErrorCodes.HTTP, 'Failed to get WFS capabilities', error as Error);
    }
  }

  public async getFeatureServiceInfo(url: string): Promise<ServiceCapabilities> {
    try {
      const options: RequestOptions = {
        url: `${url}?f=json`,
        method: 'GET'
      };
      const response = await request(options);
      const data = await response.json();
      return data as ServiceCapabilities;
    } catch (error) {
      throw new InspectorError(ErrorCodes.HTTP, 'Failed to get feature service info', error as Error);
    }
  }
} 