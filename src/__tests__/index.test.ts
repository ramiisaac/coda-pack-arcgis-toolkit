import * as index from "../index";
import {AuthManager} from "../utils/auth";
import {DatabaseManager} from "../utils/database";
import {EndpointManager} from "../utils/endpoints";
import {GraphQLManager} from "../utils/graphql";

describe("Index exports", () => {
  it("should export all required utilities", () => {
    expect(index.EndpointManager).toBeDefined();
    expect(index.DatabaseManager).toBeDefined();
    expect(index.AuthManager).toBeDefined();
    expect(index.GraphQLManager).toBeDefined();
  });

  it("should export singleton instances", () => {
    expect(index.EndpointManager.getInstance()).toBe(
      EndpointManager.getInstance(),
    );
    expect(index.DatabaseManager.getInstance()).toBe(
      DatabaseManager.getInstance(),
    );
    expect(index.AuthManager.getInstance()).toBe(AuthManager.getInstance());
    expect(index.GraphQLManager.getInstance()).toBe(
      GraphQLManager.getInstance(),
    );
  });
});
