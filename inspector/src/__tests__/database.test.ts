import { jest } from '@jest/globals';
import Database from 'better-sqlite3';
import DatabaseManager, { DatabaseManager as DatabaseManagerClass, DiscoveryCache, ServiceMetadata } from '../utils/database';
import { errorHandler } from '../utils/errors';

// Mock better-sqlite3
jest.mock('better-sqlite3', () => {
  const mockPrepare = jest.fn(() => ({
    run: jest.fn(),
    get: jest.fn(),
    all: jest.fn()
  }));
  return jest.fn(() => ({
    prepare: mockPrepare,
    exec: jest.fn(),
    close: jest.fn()
  }));
});

// Mock error handler
jest.mock('../utils/errors', () => ({
  errorHandler: {
    handleError: jest.fn()
  }
}));

const mockedDatabase = Database as jest.MockedClass<typeof Database>;
const mockedErrorHandler = errorHandler as jest.Mocked<typeof errorHandler>;

type MockStatement = {
  run: jest.Mock;
  get: jest.Mock;
  all: jest.Mock;
};

type MockDatabase = {
  prepare: jest.Mock<MockStatement, [string]>;
  exec: jest.Mock;
  close: jest.Mock;
};

type DatabaseManagerWithState = DatabaseManagerClass & {
  initialized: boolean;
};

describe('DatabaseManager', () => {
  let dbManager: DatabaseManagerWithState;
  let mockDb: MockDatabase;
  let mockPrepare: jest.Mock<MockStatement, [string]>;

  beforeEach(() => {
    dbManager = DatabaseManager.getInstance() as DatabaseManagerWithState;
    mockDb = mockedDatabase.mock.results[0].value as MockDatabase;
    mockPrepare = mockDb.prepare;
    mockPrepare.mockClear();
    mockDb.exec.mockClear();
    mockDb.close.mockClear();
    mockedErrorHandler.handleError.mockClear();
    dbManager.initialized = false;
  });

  it('should be a singleton', () => {
    const instance1 = DatabaseManager.getInstance();
    const instance2 = DatabaseManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it('should initialize the database', async () => {
    await dbManager.initialize();
    expect(mockDb.prepare).toHaveBeenCalled();
    expect(dbManager.initialized).toBe(true);
  });

  it('should not re-initialize if already initialized', async () => {
    dbManager.initialized = true;
    await dbManager.initialize();
    expect(mockDb.prepare).not.toHaveBeenCalled();
  });

  it('should handle errors during initialization', async () => {
    mockDb.prepare.mockImplementation(() => {
      throw new Error('Test error');
    });
    await expect(dbManager.initialize()).rejects.toThrow('Test error');
    expect(mockedErrorHandler.handleError).toHaveBeenCalled();
  });

  it('should save service metadata', async () => {
    const metadata: ServiceMetadata = {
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
    await dbManager.saveService(metadata);
    expect(mockPrepare).toHaveBeenCalled();
    expect(mockPrepare().run).toHaveBeenCalled();
  });

  it('should get service metadata', async () => {
    const mockService = {
      id: 'test-service',
      url: 'https://test.com/service',
      name: 'Test Service',
      category: 'test',
      version: '1.0',
      serviceType: 'MapService',
      description: 'Test description',
      lastChecked: Date.now(),
      isHealthy: 1,
      responseTime: 100
    };
    mockPrepare().get.mockResolvedValue(mockService);
    const result = await dbManager.getService('https://test.com/service');
    expect(result).toEqual({ ...mockService, isHealthy: true });
  });

  it('should return null if service not found', async () => {
    mockPrepare().get.mockResolvedValue(undefined);
    const result = await dbManager.getService('https://test.com/service');
    expect(result).toBeUndefined();
  });

  it('should find services with conditions', async () => {
    const mockServices = [{
      id: 'test-service',
      url: 'https://test.com/service',
      name: 'Test Service',
      category: 'test',
      version: '1.0',
      serviceType: 'MapService',
      description: 'Test description',
      lastChecked: Date.now(),
      isHealthy: 1,
      responseTime: 100
    }];
    mockPrepare().all.mockResolvedValue(mockServices);
    const result = await dbManager.findServices({ category: 'test' });
    expect(result).toEqual(mockServices.map(s => ({ ...s, isHealthy: s.isHealthy === 1 })));
  });

  it('should save discovery cache', async () => {
    const cache: DiscoveryCache = {
      id: 'test-cache',
      query: 'test query',
      results: '{"test": "result"}',
      timestamp: Date.now(),
      expiresAt: Date.now() + 3600000
    };
    await dbManager.saveDiscoveryCache(cache);
    expect(mockPrepare).toHaveBeenCalled();
    expect(mockPrepare().run).toHaveBeenCalled();
  });

  it('should get discovery cache', async () => {
    const mockCache = {
      id: 'test-cache',
      query: 'test query',
      results: '{"test": "result"}',
      timestamp: Date.now(),
      expiresAt: Date.now() + 3600000
    };
    mockPrepare().get.mockResolvedValue(mockCache);
    const result = await dbManager.getDiscoveryCache('test query');
    expect(result).toEqual(mockCache);
  });

  it('should return null if cache not found', async () => {
    mockPrepare().get.mockResolvedValue(undefined);
    const result = await dbManager.getDiscoveryCache('test-cache');
    expect(result).toBeUndefined();
  });

  it('should delete expired cache', async () => {
    await dbManager.clearExpiredCache();
    expect(mockDb.exec).toHaveBeenCalled();
  });

  it('should vacuum the database', async () => {
    await dbManager.vacuum();
    expect(mockDb.exec).toHaveBeenCalled();
  });

  it('should close the database', () => {
    dbManager.close();
    expect(mockDb.close).toHaveBeenCalled();
  });

  it('should handle errors', async () => {
    mockPrepare.mockImplementation(() => {
      throw new Error('Test error');
    });
    await expect(dbManager.saveService({} as ServiceMetadata)).rejects.toThrow('Test error');
    expect(mockedErrorHandler.handleError).toHaveBeenCalled();
  });
});
