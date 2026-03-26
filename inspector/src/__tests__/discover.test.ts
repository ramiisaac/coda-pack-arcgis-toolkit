import { jest } from '@jest/globals';
import { AuthManager } from '../utils/auth';
import { DatabaseManager } from '../utils/database';
import { EndpointDiscovery } from '../utils/discover';
import { EndpointManager } from '../utils/endpoints';
import { request } from '../utils/http';

// Mock necessary modules
jest.mock('../utils/endpoint');
jest.mock('../utils/database');
jest.mock('../utils/auth');
jest.mock('../utils/http', () => ({
  request: jest.fn()
}));

const mockedEndpointManager = EndpointManager as jest.MockedClass<typeof EndpointManager>;
const mockedDatabaseManager = DatabaseManager as jest.MockedClass<typeof DatabaseManager>;
const mockedAuthManager = AuthManager as jest.MockedClass<typeof AuthManager>;
const mockedRequest = request as jest.MockedFunction<typeof request>;

type MockEndpointManager = jest.Mocked<EndpointManager>;
type MockDatabaseManager = jest.Mocked<DatabaseManager>;
type MockAuthManager = jest.Mocked<AuthManager>;

describe('EndpointDiscovery', () => {
  let discovery: EndpointDiscovery;
  let mockEndpointManager: MockEndpointManager;
  let mockDatabaseManager: MockDatabaseManager;
  let mockAuthManager: MockAuthManager;

  beforeEach(() => {
    discovery = new EndpointDiscovery();
    mockEndpointManager = new mockedEndpointManager() as MockEndpointManager;
    mockDatabaseManager = new mockedDatabaseManager() as MockDatabaseManager;
    mockAuthManager = new mockedAuthManager() as MockAuthManager;
    mockedRequest.mockClear();
    mockEndpointManager.getServiceInfo.mockClear();
    mockEndpointManager.getFeatureLayerInfo.mockClear();
    mockEndpointManager.getPortalItemInfo.mockClear();
    mockEndpointManager.getWMSCapabilities.mockClear();
    mockEndpointManager.getWFSCapabilities.mockClear();
    mockDatabaseManager.saveService.mockClear();
    mockAuthManager.generateToken.mockClear();
  });

  it('should discover ArcGIS REST endpoints', async () => {
    mockedRequest.mockResolvedValue({
      ok: true,
      json: async () => ({
        services: [
          { name: 'TestService1', type: 'MapServer' },
          { name: 'TestService2', type: 'FeatureServer' },
          { name: 'TestService3', type: 'WMSServer' },
          { name: 'TestService4', type: 'WFSServer' },
          { name: 'TestService5', type: 'Portal' }
        ]
      })
    });

    mockEndpointManager.getServiceInfo.mockResolvedValue({
      id: 'test-service-1',
      type: 'MapServer',
      name: 'Test Service 1',
      description: 'Test Description',
      url: 'https://test.com/arcgis/rest/services/TestService1/MapServer',
      layers: [],
      tables: [],
      spatialReference: { wkid: 102100 },
      capabilities: 'Query,Data'
    });

    mockEndpointManager.getFeatureLayerInfo.mockResolvedValue({
      id: 'test-service-2',
      type: 'FeatureServer',
      name: 'Test Service 2',
      description: 'Test Description',
      url: 'https://test.com/arcgis/rest/services/TestService2/FeatureServer',
      layers: [],
      tables: [],
      spatialReference: { wkid: 102100 },
      capabilities: 'Query,Data'
    });

    mockEndpointManager.getPortalItemInfo.mockResolvedValue({
      id: 'test-service-5',
      type: 'Portal',
      name: 'Test Service 5',
      description: 'Test Description',
      url: 'https://test.com/arcgis/rest/services/TestService5/Portal',
      layers: [],
      tables: [],
      spatialReference: { wkid: 102100 },
      capabilities: 'Query,Data'
    });

    mockEndpointManager.getWMSCapabilities.mockResolvedValue('<WMS_Capabilities></WMS_Capabilities>');
    mockEndpointManager.getWFSCapabilities.mockResolvedValue('<WFS_Capabilities></WFS_Capabilities>');

    const endpoints = await discovery.discoverEndpoints('https://test.com/arcgis/rest/services');
    expect(endpoints.length).toBe(5);
    expect(mockDatabaseManager.saveService).toHaveBeenCalledTimes(5);
    expect(mockEndpointManager.getServiceInfo).toHaveBeenCalledTimes(1);
    expect(mockEndpointManager.getFeatureLayerInfo).toHaveBeenCalledTimes(1);
    expect(mockEndpointManager.getPortalItemInfo).toHaveBeenCalledTimes(1);
    expect(mockEndpointManager.getWMSCapabilities).toHaveBeenCalledTimes(1);
    expect(mockEndpointManager.getWFSCapabilities).toHaveBeenCalledTimes(1);
  });

  it('should handle errors when fetching service info', async () => {
    mockedRequest.mockResolvedValue({
      ok: true,
      json: async () => ({
        services: [
          { name: 'TestService1', type: 'MapServer' }
        ]
      })
    });
    mockEndpointManager.getServiceInfo.mockRejectedValue(new Error('Test error'));
    const endpoints = await discovery.discoverEndpoints('https://test.com/arcgis/rest/services');
    expect(endpoints.length).toBe(0);
    expect(mockDatabaseManager.saveService).not.toHaveBeenCalled();
  });

  it('should handle a non-ok response', async () => {
      mockedRequest.mockResolvedValue({
        ok: false,
        status: 404,
        statusText: 'Not Found'
      });
      const endpoints = await discovery.discoverEndpoints('https://test.com/arcgis/rest/services');
      expect(endpoints.length).toBe(0);
      expect(mockDatabaseManager.saveService).not.toHaveBeenCalled();
    });

  it('should handle a fetch error', async () => {
    mockedRequest.mockRejectedValue(new Error('Fetch error'));
    const endpoints = await discovery.discoverEndpoints('https://test.com/arcgis/rest/services');
    expect(endpoints.length).toBe(0);
    expect(mockDatabaseManager.saveService).not.toHaveBeenCalled();
  });

  it('should discover a single endpoint', async () => {
    mockEndpointManager.getServiceInfo.mockResolvedValue({
      id: 'test-service-1',
      type: 'MapServer',
      name: 'Test Service 1',
      description: 'Test Description',
      url: 'https://test.com/arcgis/rest/services/TestService1/MapServer',
      layers: [],
      tables: [],
      spatialReference: { wkid: 102100 },
      capabilities: 'Query,Data'
    });

    const endpoint = await discovery.discoverEndpoint('https://test.com/arcgis/rest/services/TestService1/MapServer');
    expect(endpoint).toBeDefined();
    expect(mockDatabaseManager.saveService).toHaveBeenCalledTimes(1);
  });

  it('should handle errors when discovering a single endpoint', async () => {
    mockEndpointManager.getServiceInfo.mockRejectedValue(new Error('Test error'));
    const endpoint = await discovery.discoverEndpoint('https://test.com/arcgis/rest/services/TestService1/MapServer');
    expect(endpoint).toBeUndefined();
    expect(mockDatabaseManager.saveService).not.toHaveBeenCalled();
  });

  it('should discover a single WMS endpoint', async () => {
    mockEndpointManager.getWMSCapabilities.mockResolvedValue('<WMS_Capabilities></WMS_Capabilities>');
    const endpoint = await discovery.discoverEndpoint('https://test.com/arcgis/rest/services/TestService1/WMSServer');
    expect(endpoint).toBeDefined();
    expect(mockDatabaseManager.saveService).toHaveBeenCalledTimes(1);
  });

  it('should handle errors when discovering a single WMS endpoint', async () => {
    mockEndpointManager.getWMSCapabilities.mockRejectedValue(new Error('Test error'));
    const endpoint = await discovery.discoverEndpoint('https://test.com/arcgis/rest/services/TestService1/WMSServer');
    expect(endpoint).toBeUndefined();
    expect(mockDatabaseManager.saveService).not.toHaveBeenCalled();
  });

  it('should discover a single WFS endpoint', async () => {
    mockEndpointManager.getWFSCapabilities.mockResolvedValue('<WFS_Capabilities></WFS_Capabilities>');
    const endpoint = await discovery.discoverEndpoint('https://test.com/arcgis/rest/services/TestService1/WFSServer');
    expect(endpoint).toBeDefined();
    expect(mockDatabaseManager.saveService).toHaveBeenCalledTimes(1);
  });

  it('should handle errors when discovering a single WFS endpoint', async () => {
    mockEndpointManager.getWFSCapabilities.mockRejectedValue(new Error('Test error'));
    const endpoint = await discovery.discoverEndpoint('https://test.com/arcgis/rest/services/TestService1/WFSServer');
    expect(endpoint).toBeUndefined();
    expect(mockDatabaseManager.saveService).not.toHaveBeenCalled();
  });
}); 
