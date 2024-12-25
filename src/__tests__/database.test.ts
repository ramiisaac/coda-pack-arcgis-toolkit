import { ServiceMetadata } from '../types';
import { DatabaseManager } from '../utils/database';

describe('DatabaseManager', () => {
  let dbManager: DatabaseManager;

  beforeEach(() => {
    dbManager = DatabaseManager.getInstance();
    jest.clearAllMocks();
  });

  it('should be a singleton', () => {
    const instance1 = DatabaseManager.getInstance();
    const instance2 = DatabaseManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it('should save and retrieve services', async () => {
    const service: ServiceMetadata = {
      id: 'test-service',
      url: 'https://test.com/service',
      name: 'Test Service',
      serviceType: 'FeatureServer',
      description: 'Test description',
      capabilities: ['Query', 'Create'],
      lastChecked: new Date(),
      isHealthy: true
    };

    await dbManager.saveService(service);
    const retrieved = await dbManager.getService(service.id);
    expect(retrieved).toEqual(service);
  });

  it('should list all services', async () => {
    const services = await dbManager.listServices();
    expect(Array.isArray(services)).toBe(true);
  });

  it('should delete a service', async () => {
    const id = 'test-service';
    await dbManager.deleteService(id);
    const service = await dbManager.getService(id);
    expect(service).toBeNull();
  });

  it('should clear all services', async () => {
    await dbManager.clearServices();
    const services = await dbManager.listServices();
    expect(services).toHaveLength(0);
  });
}); 