import { GraphQLManager, GraphQLEndpoint, GraphQLSchemaOptions } from '../utils/graphql';
import { GraphQLObjectType, GraphQLSchema, buildSchema, printSchema } from 'graphql';
import fetch from 'cross-fetch';
import { errorHandler } from '../utils/errors';
import { jest } from '@jest/globals';

// Mock cross-fetch
jest.mock('cross-fetch', () => jest.fn());

// Mock error handler
jest.mock('../utils/errors', () => ({
  errorHandler: {
    handleError: jest.fn()
  }
}));

const mockedFetch = fetch as jest.MockedFunction<typeof fetch>;
const mockedErrorHandler = errorHandler as jest.Mocked<typeof errorHandler>;

type GraphQLManagerHarness = GraphQLManager & {
  schemas: Map<string, GraphQLSchema>;
  typeToInterface(type: GraphQLObjectType, name: string): string;
};

describe('GraphQLManager', () => {
  let graphqlManager: GraphQLManager;

  beforeEach(() => {
    graphqlManager = GraphQLManager.getInstance();
    mockedFetch.mockClear();
    mockedErrorHandler.handleError.mockClear();
    (graphqlManager as unknown as GraphQLManagerHarness).schemas = new Map();
  });

  it('should be a singleton', () => {
    const instance1 = GraphQLManager.getInstance();
    const instance2 = GraphQLManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it('should load a schema from a URL', async () => {
    const mockSchema = buildSchema(`
      type Query {
        hello: String
      }
    `);
    mockedFetch.mockResolvedValue({
      ok: true,
      text: async () => printSchema(mockSchema)
    } as Response);
    const endpoint: GraphQLEndpoint = { url: 'https://test.com/graphql' };
    const schema = await graphqlManager.loadSchema(endpoint);
    expect(schema).toBeInstanceOf(GraphQLSchema);
  });

  it('should return cached schema if available', async () => {
    const mockSchema = buildSchema(`
      type Query {
        hello: String
      }
    `);
    const endpoint: GraphQLEndpoint = { url: 'https://test.com/graphql' };
    (graphqlManager as unknown as GraphQLManagerHarness).schemas.set(endpoint.url, mockSchema);
    const schema = await graphqlManager.loadSchema(endpoint);
    expect(schema).toBe(mockSchema);
  });

  it('should handle errors when loading schema', async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found'
    } as Response);
    const endpoint: GraphQLEndpoint = { url: 'https://test.com/graphql' };
    await expect(graphqlManager.loadSchema(endpoint)).rejects.toThrow();
    expect(mockedErrorHandler.handleError).toHaveBeenCalled();
  });

  it('should introspect a schema', async () => {
    const mockIntrospection = {
      data: {
        __schema: {
          queryType: { name: 'Query' },
          mutationType: null,
          subscriptionType: null,
          types: []
        }
      }
    };
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => mockIntrospection
    } as Response);
    const endpoint: GraphQLEndpoint = { url: 'https://test.com/graphql' };
    const introspection = await graphqlManager.introspectSchema(endpoint);
    expect(introspection).toEqual(mockIntrospection.data);
  });

  it('should handle errors during introspection', async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found'
    } as Response);
    const endpoint: GraphQLEndpoint = { url: 'https://test.com/graphql' };
    await expect(graphqlManager.introspectSchema(endpoint)).rejects.toThrow();
    expect(mockedErrorHandler.handleError).toHaveBeenCalled();
  });

  it('should export schema to SDL', async () => {
    const mockSchema = buildSchema(`
      type Query {
        hello: String
      }
    `);
    const endpoint: GraphQLEndpoint = { url: 'https://test.com/graphql' };
    (graphqlManager as unknown as GraphQLManagerHarness).schemas.set(endpoint.url, mockSchema);
    const options: GraphQLSchemaOptions = { format: 'sdl' };
    const output = await graphqlManager.exportSchema(endpoint, options);
    expect(output).toBeDefined();
  });

  it('should export schema to JSON', async () => {
    const mockSchema = buildSchema(`
      type Query {
        hello: String
      }
    `);
    const endpoint: GraphQLEndpoint = { url: 'https://test.com/graphql' };
    (graphqlManager as unknown as GraphQLManagerHarness).schemas.set(endpoint.url, mockSchema);
    const options: GraphQLSchemaOptions = { format: 'json' };
    const output = await graphqlManager.exportSchema(endpoint, options);
    expect(output).toBeDefined();
  });

  it('should export schema to TypeScript', async () => {
    const mockSchema = buildSchema(`
      type Query {
        hello: String
      }
    `);
    const endpoint: GraphQLEndpoint = { url: 'https://test.com/graphql' };
    (graphqlManager as unknown as GraphQLManagerHarness).schemas.set(endpoint.url, mockSchema);
    const options: GraphQLSchemaOptions = { format: 'ts', typeName: 'TestAPI' };
    const output = await graphqlManager.exportSchema(endpoint, options);
    expect(output).toContain('export interface TestAPIQuery');
  });

  it('should handle errors during schema export', async () => {
    const endpoint: GraphQLEndpoint = { url: 'https://test.com/graphql' };
    const options: GraphQLSchemaOptions = { format: 'sdl' };
    await expect(graphqlManager.exportSchema(endpoint, options)).rejects.toThrow();
    expect(mockedErrorHandler.handleError).toHaveBeenCalled();
  });

  it('should convert GraphQL type to TypeScript interface', () => {
    const mockSchema = buildSchema(`
      type Query {
        hello: String
        count: Int
        isTrue: Boolean
        id: ID
        items: [String]
        nested: Nested
      }
      type Nested {
        value: String!
      }
    `);
    const queryType = mockSchema.getQueryType();
    const tsInterface = (graphqlManager as unknown as GraphQLManagerHarness).typeToInterface(queryType as GraphQLObjectType, 'TestQuery');
    expect(tsInterface).toContain('export interface TestQuery');
    expect(tsInterface).toContain('hello?: string;');
    expect(tsInterface).toContain('count?: number;');
    expect(tsInterface).toContain('isTrue?: boolean;');
    expect(tsInterface).toContain('id?: string;');
    expect(tsInterface).toContain('items?: string[];');
    expect(tsInterface).toContain('nested?: Nested;');
  });

  it('should convert GraphQL type to TypeScript type', () => {
    const mockSchema = buildSchema(`
      type Query {
        hello: String!
        count: Int!
        isTrue: Boolean!
        id: ID!
        items: [String!]!
        nested: Nested!
      }
      type Nested {
        value: String!
      }
    `);
    const queryType = mockSchema.getQueryType();
    const tsInterface = (graphqlManager as unknown as GraphQLManagerHarness).typeToInterface(queryType as GraphQLObjectType, 'TestQuery');
    expect(tsInterface).toContain('hello: string;');
    expect(tsInterface).toContain('count: number;');
    expect(tsInterface).toContain('isTrue: boolean;');
    expect(tsInterface).toContain('id: string;');
    expect(tsInterface).toContain('items: string[];');
    expect(tsInterface).toContain('nested: Nested;');
  });
}); 
