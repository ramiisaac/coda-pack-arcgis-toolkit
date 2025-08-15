import {ServiceInfo} from "../types";
import {DatabaseManager} from "../utils/database";
import {EndpointDiscovery} from "../utils/discover";
import {EndpointManager} from "../utils/endpoints";

jest.mock("../utils/database");
jest.mock("../utils/endpoints");

describe("EndpointDiscovery", () => {
  let discovery: EndpointDiscovery;
  let mockEndpointManager: EndpointManager;
  let mockDbManager: DatabaseManager;

  beforeEach(() => {
    jest.clearAllMocks();
    discovery = EndpointDiscovery.getInstance();
    mockEndpointManager = EndpointManager.getInstance();
    mockDbManager = DatabaseManager.getInstance();
  });

  it("should be a singleton", () => {
    let instance1 = EndpointDiscovery.getInstance();
    let instance2 = EndpointDiscovery.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should discover endpoints successfully", async () => {
    let mockServiceInfo: ServiceInfo = {
      name: "Test Service",
      type: "FeatureServer",
      url: "https://test.com/arcgis/rest/services/test",
      description: "Test description",
      capabilities: ["Query", "Create"],
    };

    jest
      .spyOn(mockEndpointManager, "getServiceInfo")
      .mockResolvedValue(mockServiceInfo);
    jest
      .spyOn(mockEndpointManager, "transformToEndpointMetadata")
      .mockReturnValue({
        url: mockServiceInfo.url,
        name: mockServiceInfo.name,
        serviceType: mockServiceInfo.type,
        description: mockServiceInfo.description,
        capabilities: mockServiceInfo.capabilities,
      });

    jest.spyOn(mockDbManager, "saveService").mockResolvedValue();

    let endpoints = await discovery.discoverEndpoints(
      "https://test.com/arcgis/rest/services",
    );
    expect(endpoints).toHaveLength(1);
    expect(endpoints[0].name).toBe("Test Service");
  });

  it("should handle discovery errors", async () => {
    jest
      .spyOn(mockEndpointManager, "getServiceInfo")
      .mockRejectedValue(new Error("Service not found"));

    await expect(
      discovery.discoverEndpoints("https://invalid.com"),
    ).rejects.toThrow();
  });
});
