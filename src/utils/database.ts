import { ServiceMetadata } from '../types/index';
import { ErrorCodes, InspectorError } from './errors';

export class DatabaseManager {
  private constructor() {}

  private static instance: DatabaseManager;
  private services: Map<string, ServiceMetadata> = new Map();

  public static getInstance(): DatabaseManager {
    if (!DatabaseManager.instance) {
      DatabaseManager.instance = new DatabaseManager();
    }
    return DatabaseManager.instance;
  }

  public async saveService(service: ServiceMetadata): Promise<void> {
    try {
      this.services.set(service.id, service);
    } catch (error) {
      throw new InspectorError(ErrorCodes.DATABASE, 'Failed to save service', error as Error);
    }
  }

  public async getService(id: string): Promise<ServiceMetadata | undefined> {
    try {
      return this.services.get(id);
    } catch (error) {
      throw new InspectorError(ErrorCodes.DATABASE, 'Failed to get service', error as Error);
    }
  }

  public async getAllServices(): Promise<ServiceMetadata[]> {
    try {
      return Array.from(this.services.values());
    } catch (error) {
      throw new InspectorError(ErrorCodes.DATABASE, 'Failed to get all services', error as Error);
    }
  }

  public async deleteService(id: string): Promise<boolean> {
    try {
      return this.services.delete(id);
    } catch (error) {
      throw new InspectorError(ErrorCodes.DATABASE, 'Failed to delete service', error as Error);
    }
  }

  public async clearServices(): Promise<void> {
    try {
      this.services.clear();
    } catch (error) {
      throw new InspectorError(ErrorCodes.DATABASE, 'Failed to clear services', error as Error);
    }
  }

  public async updateService(service: ServiceMetadata): Promise<void> {
    try {
      if (!this.services.has(service.id)) {
        throw new Error(`Service with ID ${service.id} not found`);
      }
      this.services.set(service.id, service);
    } catch (error) {
      throw new InspectorError(ErrorCodes.DATABASE, 'Failed to update service', error as Error);
    }
  }

  public async getServicesByType(type: string): Promise<ServiceMetadata[]> {
    try {
      return Array.from(this.services.values()).filter(service => service.serviceType === type);
    } catch (error) {
      throw new InspectorError(ErrorCodes.DATABASE, 'Failed to get services by type', error as Error);
    }
  }

  public async getHealthyServices(): Promise<ServiceMetadata[]> {
    try {
      return Array.from(this.services.values()).filter(service => service.isHealthy);
    } catch (error) {
      throw new InspectorError(ErrorCodes.DATABASE, 'Failed to get healthy services', error as Error);
    }
  }

  public async getUnhealthyServices(): Promise<ServiceMetadata[]> {
    try {
      return Array.from(this.services.values()).filter(service => !service.isHealthy);
    } catch (error) {
      throw new InspectorError(ErrorCodes.DATABASE, 'Failed to get unhealthy services', error as Error);
    }
  }

  public async getServiceCount(): Promise<number> {
    try {
      return this.services.size;
    } catch (error) {
      throw new InspectorError(ErrorCodes.DATABASE, 'Failed to get service count', error as Error);
    }
  }
} 