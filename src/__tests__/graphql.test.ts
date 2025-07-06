import {jest} from "@jest/globals";
import {expect} from "chai";
import {
  buildSchema,
  GraphQLEnumType,
  GraphQLObjectType,
  GraphQLString,
} from "graphql";
import {ErrorHandler} from "../utils/errors";
import {GraphQLManager} from "../utils/graphql";

jest.mock("node-fetch");
jest.mock("../utils/errors");

describe("GraphQLManager", () => {
  let graphqlManager: GraphQLManager;
  const mockedFetch = jest.fn();
  const mockedErrorHandler =
    ErrorHandler.getInstance() as jest.Mocked<ErrorHandler>;

  const mockSchema = buildSchema(`
    type Query {
      hello: String
    }
  `);

  beforeEach(() => {
    mockedFetch.mockClear();
    global.fetch = mockedFetch;
    graphqlManager = GraphQLManager.getInstance();
    graphqlManager.schemaCache.clear();
  });

  it("should be a singleton", () => {
    const instance1 = GraphQLManager.getInstance();
    const instance2 = GraphQLManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should load a schema from a URL", async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({data: {__schema: {types: []}}}),
    });

    const endpoint = {url: "https://test.com/graphql"};
    const schema = await graphqlManager.loadSchema(endpoint);
    expect(schema).toBeDefined();
  }, 15000);

  it("should return cached schema if available", async () => {
    const endpoint = {url: "https://test.com/graphql"};
    graphqlManager.schemaCache.set(endpoint.url, mockSchema);
    const schema = await graphqlManager.loadSchema(endpoint);
    expect(schema).toBe(mockSchema);
  });

  it("should handle errors when loading schema", async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: "Not Found",
    });

    const endpoint = {url: "https://test.com/graphql"};
    await expect(graphqlManager.loadSchema(endpoint)).rejects.toThrow();
  }, 15000);

  it("should introspect a schema", async () => {
    const mockIntrospection = {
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

    const endpoint = {url: "https://test.com/graphql"};
    const schema = await graphqlManager.introspectSchema(endpoint);
    expect(schema).toBeDefined();
  }, 15000);

  it("should handle errors during introspection", async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: "Not Found",
    });

    const endpoint = {url: "https://test.com/graphql"};
    await expect(graphqlManager.introspectSchema(endpoint)).rejects.toThrow();
  }, 15000);

  it("should export schema to SDL", async () => {
    graphqlManager.schemaCache.set("https://test.com/graphql", mockSchema);
    const endpoint = {url: "https://test.com/graphql"};
    const options = {format: "sdl" as const};
    const sdl = await graphqlManager.exportSchema(endpoint, options);
    expect(sdl).toContain("type Query");
  });

  it("should export schema to JSON", async () => {
    graphqlManager.schemaCache.set("https://test.com/graphql", mockSchema);
    const endpoint = {url: "https://test.com/graphql"};
    const options = {format: "json" as const};
    const json = await graphqlManager.exportSchema(endpoint, options);
    expect(JSON.parse(json)).toHaveProperty("data.__schema");
  });

  it("should export schema to TypeScript", async () => {
    graphqlManager.schemaCache.set("https://test.com/graphql", mockSchema);
    const endpoint = {url: "https://test.com/graphql"};
    const options = {format: "ts" as const};
    const ts = await graphqlManager.exportSchema(endpoint, options);
    expect(ts).toContain("export interface Query");
  });

  it("should handle errors during schema export", async () => {
    const endpoint = {url: "https://test.com/graphql"};
    const options = {format: "sdl" as const};
    await expect(
      graphqlManager.exportSchema(endpoint, options),
    ).rejects.toThrow();
    expect(mockedErrorHandler.handleError).toHaveBeenCalled();
  }, 15000);

  it("should convert GraphQL type to TypeScript interface", () => {
    const type = new GraphQLObjectType({
      name: "User",
      fields: {
        id: {type: GraphQLString},
        name: {type: GraphQLString},
      },
    });
    const ts = graphqlManager.convertToTypeScript(type);
    expect(ts).toContain("export interface User");
  });

  it("should convert GraphQL type to TypeScript type", () => {
    const type = new GraphQLEnumType({
      name: "UserRole",
      values: {
        ADMIN: {value: "ADMIN"},
        USER: {value: "USER"},
      },
    });
    const ts = graphqlManager.convertToTypeScript(type);
    expect(ts).toContain("export type UserRole");
  });
});
