import { GraphQLFileLoader } from '@graphql-tools/graphql-file-loader';
import { loadSchema } from '@graphql-tools/load';
import { UrlLoader } from '@graphql-tools/url-loader';
import { writeFileSync } from 'fs';
import { getIntrospectionQuery, GraphQLSchema, printSchema } from 'graphql';
import { join } from 'path';
import { ErrorCodes, errorHandler, InspectorError } from './errors';

export interface GraphQLEndpoint {
  url: string;
  headers?: Record<string, string>;
  introspection?: boolean;
}

export interface GraphQLSchemaOptions {
  outputPath?: string;
  format?: 'sdl' | 'json' | 'ts';
  typeName?: string;
}

export class GraphQLManager {
  private static instance: GraphQLManager;
  private schemas: Map<string, GraphQLSchema> = new Map();

  private constructor() {}

  static getInstance(): GraphQLManager {
    if (!this.instance) {
      this.instance = new GraphQLManager();
    }
    return this.instance;
  }

  async getSchema(endpoint: GraphQLEndpoint): Promise<GraphQLSchema> {
    try {
      if (this.schemas.has(endpoint.url)) {
        return this.schemas.get(endpoint.url)!;
      }

      const schema = await this.loadSchema(endpoint);
      this.schemas.set(endpoint.url, schema);
      return schema;
    } catch (error) {
      if (error instanceof Error) {
        errorHandler.handleError(new InspectorError(ErrorCodes.SCHEMA, 'Failed to get GraphQL schema', error));
      } else {
        errorHandler.handleError(new InspectorError(ErrorCodes.SCHEMA, 'Unknown error occurred while getting schema'));
      }
      throw error;
    }
  }

  async loadSchema(endpoint: GraphQLEndpoint): Promise<GraphQLSchema> {
    try {
      if (this.schemas.has(endpoint.url)) {
        return this.schemas.get(endpoint.url)!;
      }

      const schema = await loadSchema(endpoint.url, {
        loaders: [
          new UrlLoader(),
          new GraphQLFileLoader()
        ],
        headers: endpoint.headers,
        method: 'POST'
      });

      this.schemas.set(endpoint.url, schema);
      return schema;
    } catch (error) {
      if (error instanceof Error) {
        errorHandler.handleError(new InspectorError(ErrorCodes.SCHEMA, 'Failed to load GraphQL schema', error));
      } else {
        errorHandler.handleError(new InspectorError(ErrorCodes.SCHEMA, 'Unknown error occurred while loading schema'));
      }
      throw error;
    }
  }

  async introspectSchema(endpoint: GraphQLEndpoint): Promise<any> {
    try {
      const response = await fetch(endpoint.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...endpoint.headers
        },
        body: JSON.stringify({
          query: getIntrospectionQuery()
        })
      });

      if (!response.ok) {
        throw new InspectorError(ErrorCodes.SCHEMA, `Failed to introspect schema: ${response.statusText}`);
      }

      const { data } = await response.json();
      return data;
    } catch (error) {
      if (error instanceof Error) {
        errorHandler.handleError(new InspectorError(ErrorCodes.SCHEMA, 'Failed to introspect GraphQL schema', error));
      } else {
        errorHandler.handleError(new InspectorError(ErrorCodes.SCHEMA, 'Unknown error occurred while introspecting schema'));
      }
      throw error;
    }
  }

  async generateTypes(schema: GraphQLSchema, options: GraphQLSchemaOptions = {}): Promise<string> {
    try {
      let output: string;

      switch (options.format) {
        case 'json':
          output = JSON.stringify(schema.toConfig(), null, 2);
          break;
        case 'ts':
          // Convert schema to TypeScript interfaces
          output = this.schemaToTypeScript(schema, options.typeName);
          break;
        case 'sdl':
        default:
          output = printSchema(schema);
          break;
      }

      if (options.outputPath) {
        const extension = options.format === 'ts' ? 'ts' :
                         options.format === 'json' ? 'json' : 'graphql';
        const filename = `schema.${extension}`;
        writeFileSync(join(options.outputPath, filename), output);
      }

      return output;
    } catch (error) {
      if (error instanceof Error) {
        errorHandler.handleError(new InspectorError(ErrorCodes.SCHEMA, 'Failed to generate types from GraphQL schema', error));
      } else {
        errorHandler.handleError(new InspectorError(ErrorCodes.SCHEMA, 'Unknown error occurred while generating types'));
      }
      throw error;
    }
  }

  private schemaToTypeScript(schema: GraphQLSchema, baseTypeName: string = 'API'): string {
    const config = schema.toConfig();
    const types: string[] = [];

    // Process Query type
    if (config.query) {
      types.push(this.typeToInterface(config.query, `${baseTypeName}Query`));
    }

    // Process Mutation type
    if (config.mutation) {
      types.push(this.typeToInterface(config.mutation, `${baseTypeName}Mutation`));
    }

    // Process Subscription type
    if (config.subscription) {
      types.push(this.typeToInterface(config.subscription, `${baseTypeName}Subscription`));
    }

    // Process all other types
    for (const type of Object.values(config.types)) {
      if (!type.name.startsWith('__')) {
        types.push(this.typeToInterface(type, type.name));
      }
    }

    return types.join('\n\n');
  }

  private typeToInterface(type: unknown, name: string): string {
    const fields = Object.entries(type.getFields()).map(([fieldName, field]: [string, any]) => {
      const fieldType = this.getTypeScriptType(field.type);
      const isRequired = field.type.toString().endsWith('!');
      return `  ${fieldName}${isRequired ? '' : '?'}: ${fieldType};`;
    });

    return `export interface ${name} {\n${fields.join('\n')}\n}`;
  }

  private getTypeScriptType(type: unknown): string {
    const typeStr = type.toString();
    
    // Handle non-null types
    if (typeStr.endsWith('!')) {
      return this.getTypeScriptType(type.ofType);
    }

    // Handle list types
    if (typeStr.startsWith('[') && typeStr.endsWith(']')) {
      const innerType = this.getTypeScriptType(type.ofType);
      return `${innerType}[]`;
    }

    // Map GraphQL scalar types to TypeScript types
    switch (typeStr) {
      case 'Int':
        return 'number';
      case 'Float':
        return 'number';
      case 'String':
        return 'string';
      case 'Boolean':
        return 'boolean';
      case 'ID':
        return 'string';
      default:
        return typeStr;
    }
  }

  /**
   * Exports a GraphQL schema to a specified format.
   * @param endpoint The GraphQL endpoint.
   * @param options The export options.
   * @returns A promise that resolves to the exported schema string.
   */
  async exportSchema(endpoint: GraphQLEndpoint, options: GraphQLSchemaOptions): Promise<string> {
    try {
      const schema = await this.getSchema(endpoint);
      if (options.format === 'sdl') {
        return printSchema(schema);
      } else if (options.format === 'ts') {
        const queryType = schema.getQueryType();
        const mutationType = schema.getMutationType();
        const subscriptionType = schema.getSubscriptionType();

        let tsSchema = '';
        if (queryType) {
          tsSchema += this.typeToInterface(queryType, `${options.typeName}Query`);
        }
        if (mutationType) {
          tsSchema += this.typeToInterface(mutationType, `${options.typeName}Mutation`);
        }
        if (subscriptionType) {
          tsSchema += this.typeToInterface(subscriptionType, `${options.typeName}Subscription`);
        }

        return tsSchema;
      } else {
        throw new InspectorError(ErrorCodes.SCHEMA, `Unsupported export format: ${options.format}`);
      }
    } catch (error) {
      if (error instanceof Error) {
        errorHandler.handleError(new InspectorError(ErrorCodes.SCHEMA, 'Failed to export GraphQL schema', error));
      } else {
        errorHandler.handleError(new InspectorError(ErrorCodes.SCHEMA, 'Unknown error occurred while exporting schema'));
      }
      throw error;
    }
  }
}

export default GraphQLManager.getInstance(); 