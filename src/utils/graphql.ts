import { buildSchema, GraphQLSchema, introspectionQuery } from 'graphql';
import { ErrorCodes, InspectorError } from '../errors/ApiError';
import { request } from '../helpers/apiClient';
import { GraphQLEndpoint, GraphQLSchemaOptions } from '../types/index';

export class GraphQLManager {
  private constructor() {}

  private static instance: GraphQLManager;
  private schemaCache: Map<string, GraphQLSchema> = new Map();

  public static getInstance(): GraphQLManager {
    if (!GraphQLManager.instance) {
      GraphQLManager.instance = new GraphQLManager();
    }
    return GraphQLManager.instance;
  }

  public async loadSchema(endpoint: GraphQLEndpoint): Promise<GraphQLSchema> {
    if (this.schemaCache.has(endpoint.url)) {
      return this.schemaCache.get(endpoint.url)!;
    }

    try {
      const response = await request({
        url: endpoint.url,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: introspectionQuery
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const schema = buildSchema(this.generateSDL(data));
      this.schemaCache.set(endpoint.url, schema);
      return schema;
    } catch (error) {
      throw new InspectorError(ErrorCodes.SCHEMA, 'Failed to load GraphQL schema', error as Error);
    }
  }

  public async introspectSchema(endpoint: GraphQLEndpoint): Promise<any> {
    try {
      const response = await request({
        url: endpoint.url,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: introspectionQuery
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      throw new InspectorError(ErrorCodes.SCHEMA, 'Failed to introspect GraphQL schema', error as Error);
    }
  }

  public async exportSchema(endpoint: GraphQLEndpoint, options: GraphQLSchemaOptions): Promise<string> {
    try {
      const schema = await this.loadSchema(endpoint);

      switch (options.format) {
        case 'sdl':
          return this.exportSDL(schema);
        case 'json':
          return this.exportJSON(schema);
        case 'ts':
          return this.exportTypeScript(schema);
        default:
          throw new Error(`Unsupported format: ${options.format}`);
      }
    } catch (error) {
      throw new InspectorError(ErrorCodes.SCHEMA, 'Failed to export GraphQL schema', error as Error);
    }
  }

  private exportSDL(schema: GraphQLSchema): string {
    return schema.toString();
  }

  private exportJSON(schema: GraphQLSchema): string {
    return JSON.stringify(schema.toConfig(), null, 2);
  }

  private exportTypeScript(schema: GraphQLSchema): string {
    const types = schema.getTypeMap();
    let output = '';

    for (const [name, type] of Object.entries(types)) {
      if (name.startsWith('__')) continue;
      output += this.convertToTypeScript(type) + '\n\n';
    }

    return output;
  }

  private convertToTypeScript(type: any): string {
    // Implementation of GraphQL to TypeScript type conversion
    return `export interface ${type.name} {\n  // TODO: Implement type conversion\n}`;
  }

  private generateSDL(introspectionResult: any): string {
    // Implementation of introspection result to SDL conversion
    return '# TODO: Implement SDL generation';
  }
} 