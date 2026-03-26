import { jest } from '@jest/globals';
import fetch from 'cross-fetch';
import { EndpointManager, EndpointType } from '../utils/endpoints';

// Mock cross-fetch
jest.mock('cross-fetch', () => jest.fn());

const mockedFetch = fetch as jest.MockedFunction<typeof fetch>;

describe('EndpointManager', () => {
  let endpointManager: EndpointManager;

  beforeEach(() => {
    endpointManager = new EndpointManager();
    mockedFetch.mockClear();
  });

  it('should transform service metadata to endpoint metadata', () => {
    const serviceMetadata = {
      id: 'test-service',
      url: 'https://test.com/service',
      name: 'Test Service',
      category: 'test',
      version: '1.0',
      serviceType: 'MapService',
      description: 'Test description',
      lastChecked: Date.now(),
      isHealthy: true,
      responseTime: 100
    };
    const endpointMetadata = endpointManager.transformToEndpointMetadata(serviceMetadata);
    expect(endpointMetadata.id).toBe(serviceMetadata.id);
    expect(endpointMetadata.url).toBe(serviceMetadata.url);
    expect(endpointMetadata.name).toBe(serviceMetadata.name);
    expect(endpointMetadata.version).toBe(serviceMetadata.version);
  });

  it('should get feature layer info', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        currentVersion: 10.9,
        serviceDescription: 'Test Service',
        layers: [{ id: 0, fields: [{ name: 'id' }] }],
        tables: [],
        spatialReference: { wkid: 102100 },
        capabilities: 'Query,Data',
        description: 'Test Description',
        name: 'Test Service Name'
      })
    } as Response);
    const metadata = await endpointManager.getFeatureLayerInfo('https://test.com/service');
    expect(metadata).toBeDefined();
    expect(metadata.type).toBe(EndpointType.FeatureLayer);
  });

  it('should throw error if not a feature layer', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        currentVersion: 10.9,
        serviceDescription: 'Test Service',
        layers: [{ id: 0 }],
        tables: [],
        spatialReference: { wkid: 102100 },
        capabilities: 'Query,Data',
        description: 'Test Description',
        name: 'Test Service Name'
      })
    } as Response);
    await expect(endpointManager.getFeatureLayerInfo('https://test.com/service')).rejects.toThrow('Endpoint is not a Feature Layer');
  });

  it('should get map service info', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        currentVersion: 10.9,
        serviceDescription: 'Test Service',
        layers: [{ id: 0 }],
        tables: [],
        spatialReference: { wkid: 102100 },
        capabilities: 'Query,Data',
        description: 'Test Description',
        name: 'Test Service Name'
      })
    } as Response);
    const metadata = await endpointManager.getMapServiceInfo('https://test.com/service');
    expect(metadata).toBeDefined();
    expect(metadata.type).toBe(EndpointType.MapService);
  });

  it('should throw error if not a map service', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        currentVersion: 10.9,
        serviceDescription: 'Test Service',
        layers: [],
        tables: [],
        spatialReference: { wkid: 102100 },
        capabilities: 'Query,Data',
        description: 'Test Description',
        name: 'Test Service Name'
      })
    } as Response);
    await expect(endpointManager.getMapServiceInfo('https://test.com/service')).rejects.toThrow('Endpoint is not a Map Service');
  });

  it('should get portal item info', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        type: 'Web Map',
        description: 'Test Description',
        name: 'Test Service Name'
      })
    } as Response);
    const metadata = await endpointManager.getPortalItemInfo('https://test.com/service');
    expect(metadata).toBeDefined();
    expect(metadata.type).toBe(EndpointType.PortalItem);
  });

  it('should throw error if not a portal item', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        currentVersion: 10.9,
        serviceDescription: 'Test Service',
        layers: [],
        tables: [],
        spatialReference: { wkid: 102100 },
        capabilities: 'Query,Data',
        description: 'Test Description',
        name: 'Test Service Name'
      })
    } as Response);
    await expect(endpointManager.getPortalItemInfo('https://test.com/service')).rejects.toThrow('Endpoint is not a Portal Item');
  });

  it('should get WMS capabilities', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      text: async () => '<WMS_Capabilities></WMS_Capabilities>'
    } as Response);
    const capabilities = await endpointManager.getWMSCapabilities('https://test.com/service');
    expect(capabilities).toBe('<WMS_Capabilities></WMS_Capabilities>');
  });

  it('should handle errors when fetching WMS capabilities', async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found'
    } as Response);
    await expect(endpointManager.getWMSCapabilities('https://test.com/service')).rejects.toThrow('Failed to fetch WMS capabilities: Not Found');
  });

  it('should get WFS capabilities', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      text: async () => '<WFS_Capabilities></WFS_Capabilities>'
    } as Response);
    const capabilities = await endpointManager.getWFSCapabilities('https://test.com/service');
    expect(capabilities).toBe('<WFS_Capabilities></WFS_Capabilities>');
  });

  it('should handle errors when fetching WFS capabilities', async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found'
    } as Response);
    await expect(endpointManager.getWFSCapabilities('https://test.com/service')).rejects.toThrow('Failed to fetch WFS capabilities: Not Found');
  });
}); 
