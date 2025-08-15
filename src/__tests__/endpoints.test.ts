import {ServiceInfo} from "../../inspector/src/utils/types";
import {EndpointManager} from "../../inspector/src/utils/endpoints";

jest.mock("../../inspector/src/utils/http");

describe("EndpointManager", () => {
  let endpointManager: EndpointManager;

  beforeEach(() => {
    jest.clearAllMocks();
    endpointManager = EndpointManager.getInstance();
  });

  it("should be a singleton", () => {
    let instance1 = EndpointManager.getInstance();
    let instance2 = EndpointManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should get service info", async () => {
    let mockServiceInfo: ServiceInfo = {
      name: "Test Service",
      type: "FeatureServer",
      url: "https://test.com/service",
      description: "Test description",
      capabilities: ["Query", "Create"],
    };

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockServiceInfo),
    });

    let info = await endpointManager.getServiceInfo("https://test.com/service");
    expect(info).toEqual(mockServiceInfo);
  });

  it("should transform service info to endpoint metadata", () => {
    let serviceInfo: ServiceInfo = {
      name: "Test Service",
      type: "FeatureServer",
      url: "https://test.com/service",
      description: "Test description",
      capabilities: ["Query", "Create"],
    };

    let metadata = endpointManager.transformToEndpointMetadata(serviceInfo);
    expect(metadata.name).toBe(serviceInfo.name);
    expect(metadata.serviceType).toBe(serviceInfo.type);
    expect(metadata.url).toBe(serviceInfo.url);
  });

  it("should get feature layer info", async () => {
    let mockFeatureLayer: ServiceInfo = {
      name: "Test Layer",
      type: "Feature Layer",
      url: "https://test.com/service/0",
      description: "Test feature layer",
      capabilities: ["Query"],
    };

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockFeatureLayer),
    });

    let info = await endpointManager.getFeatureLayerInfo(
      "https://test.com/service/0",
    );
    expect(info).toEqual(mockFeatureLayer);
  });

  it("should handle non-feature layer endpoints", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({type: "Map Service"}),
    });

    await expect(
      endpointManager.getFeatureLayerInfo("https://test.com/service"),
    ).rejects.toThrow("Endpoint is not a Feature Layer");
  });

  it("should get map service info", async () => {
    let mockMapService: ServiceInfo = {
      name: "Test Map",
      type: "Map Service",
      url: "https://test.com/service",
      description: "Test map service",
      capabilities: ["Query", "Export"],
    };

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockMapService),
    });

    let info = await endpointManager.getMapServiceInfo(
      "https://test.com/service",
    );
    expect(info).toEqual(mockMapService);
  });

  it("should handle non-map service endpoints", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({type: "Feature Layer"}),
    });

    await expect(
      endpointManager.getMapServiceInfo("https://test.com/service"),
    ).rejects.toThrow("Endpoint is not a Map Service");
  });
});
