export interface ServiceMetadata {
  id: string;
  url: string;
  name: string;
  serviceType: string;
  capabilities?: any;
  portalInfo?: any;
  lastChecked: Date;
  isHealthy: boolean;
}

export interface EndpointMetadata extends ServiceMetadata {}

export interface RequestOptions {
  url: string;
  method: string;
  headers?: Record<string, string>;
  body?: string;
  timeout?: number;
}

export interface GraphQLEndpoint {
  url: string;
  headers?: Record<string, string>;
}

export interface GraphQLSchemaOptions {
  format: 'sdl' | 'json' | 'ts';
  outputPath?: string;
} 