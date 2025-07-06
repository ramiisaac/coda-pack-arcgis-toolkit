export interface EndpointMetadata {
  id?: string;
  url: string;
  type: string;
  name: string;
  description?: string;
  category?: string;
  metadata?: Record<string, any>;
}

export interface ServiceMetadata {
  url: string;
  name: string;
  type: string;
  description?: string;
  metadata?: Record<string, any>;
  isHealthy?: boolean;
  lastChecked?: Date;
}

export interface DiscoveryCache {
  id: string;
  query: string;
  results: string;
  timestamp: number;
  expiresAt: number;
}

export interface ServiceInfo {
  name: string;
  type: string;
  description?: string;
  metadata?: Record<string, any>;
} 