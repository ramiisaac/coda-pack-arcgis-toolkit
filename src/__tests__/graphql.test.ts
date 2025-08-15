import {jest} from "@jest/globals";
import {expect} from "chai";
import {
  buildSchema,
  GraphQLEnumType,
  GraphQLObjectType,
  GraphQLString,
} from "graphql";
import {ErrorHandler} from "../../inspector/src/utils/errors";
import {GraphQLManager} from "../../inspector/src/utils/graphql";

jest.mock("node-fetch");
jest.mock("../../inspector/src/utils/errors");

describe("GraphQLManager", () => {
  let graphqlManager: GraphQLManager;
  let mockedFetch = jest.fn();
  let mockedErrorHandler =
    ErrorHandler.getInstance() as jest.Mocked<ErrorHandler>;

  let mockSchema = buildSchema(`
    type Query {
      hello: String
    }
  `);

  beforeEach(() => {
    mockedFetch.mockClear();
    global.fetch = mockedFetch;
    graphqlManager = GraphQLManager.getInstance();
    graphqlManager.schemas.clear(); // Clear the schema cache
  });

  it("should be a singleton", () => {
    let instance1 = GraphQLManager.getInstance();
    let instance2 = GraphQLManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should load a schema from a URL", async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({data: {__schema: {types: []}}}),
    });

    let endpoint = {url: "https://test.com/graphql"};
    let schema = await graphqlManager.loadSchema(endpoint);
    expect(schema).toBeDefined();
  }, 15000);

  it("should return cached schema if available", async () => {
    let endpoint = {url: "https://test.com/graphql"};
    graphqlManager.schemas.set(endpoint.url, mockSchema);
    let schema = await graphqlManager.getSchema(endpoint);
    expect(schema).toBe(mockSchema);
  });

  it("should handle errors when loading schema", async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: "Not Found",
    });

    let endpoint = {url: "https://test.com/graphql"};
    await expect(graphqlManager.loadSchema(endpoint)).rejects.toThrow();
  }, 15000);

  it("should introspect a schema", async () => {
    let mockIntrospection = {
      data: {
        __schema: {
          types: [],
        },
      },
    };

    mockedFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockIntrospection),
    });

    let endpoint = {url: "https://test.com/graphql"};
    let schema = await graphqlManager.introspectSchema(endpoint);
    expect(schema).toBeDefined();
  }, 15000);

  it("should handle errors during introspection", async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: "Not Found",
    });

    let endpoint = {url: "https://test.com/graphql"};
    await expect(graphqlManager.introspectSchema(endpoint)).rejects.toThrow();
  }, 15000);

  it("should export schema to SDL", async () => {
    graphqlManager.schemas.set("https://test.com/graphql", mockSchema);
    let options = {format: "sdl" as const};
    let sdl = await graphqlManager.generateTypes(mockSchema, options);
    expect(sdl).toContain("type Query");
  });

  it("should export schema to JSON", async () => {
    graphqlManager.schemaCache.set("https://test.com/graphql", mockSchema);
    let endpoint = {url: "https://test.com/graphql"};
    let options = {format: "json" as const};
    let json = await graphqlManager.exportSchema(endpoint, options);
    expect(JSON.parse(json)).toHaveProperty("data.__schema");
  });

  it("should export schema to TypeScript", async () => {
    graphqlManager.schemaCache.set("https://test.com/graphql", mockSchema);
    let endpoint = {url: "https://test.com/graphql"};
    let options = {format: "ts" as const};
    let ts = await graphqlManager.exportSchema(endpoint, options);
    expect(ts).toContain("export interface Query");
  });

  it("should handle errors during schema export", async () => {
    let endpoint = {url: "https://test.com/graphql"};
    let options = {format: "sdl" as const};
    await expect(
      graphqlManager.exportSchema(endpoint, options),
    ).rejects.toThrow();
    expect(mockedErrorHandler.handleError).toHaveBeenCalled();
  }, 15000);

  it("should convert GraphQL type to TypeScript interface", async () => {
    let options = {format: "ts" as const, typeName: "User"};
    let ts = await graphqlManager.generateTypes(mockSchema, options);
    expect(ts).toContain("interface");
  });

  it("should convert GraphQL type to TypeScript type", () => {
    let type = new GraphQLEnumType({
      name: "UserRole",
      values: {
        ADMIN: {value: "ADMIN"},
        USER: {value: "USER"},
      },
    });
    let ts = graphqlManager.convertToTypeScript(type);
    expect(ts).toContain("export type UserRole");
  });
});
