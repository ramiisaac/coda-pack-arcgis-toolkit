import {jest} from "@jest/globals";
import {isValidArcGisUrl, validateArcGisEndpoint} from "../../inspector/src/utils/validation";

jest.mock("node-fetch");

describe("Validation Utilities", () => {
  let mockedFetch = jest.fn();
  global.fetch = mockedFetch;

  beforeEach(() => {
    mockedFetch.mockClear();
  });

  describe("isValidArcGisUrl", () => {
    it("should validate a valid ArcGIS URL", () => {
      expect(
        isValidArcGisUrl("https://services.arcgis.com/rest/services"),
      ).toBe(true);
      expect(
        isValidArcGisUrl("https://services1.arcgisonline.com/rest/services"),
      ).toBe(true);
      expect(isValidArcGisUrl("https://test.com/arcgis/rest/services")).toBe(
        true,
      );
      expect(isValidArcGisUrl("https://test.com/gis/rest/services")).toBe(true);
    });

    it("should invalidate an invalid ArcGIS URL", () => {
      expect(isValidArcGisUrl("https://invalid-url.com")).toBe(false);
      expect(isValidArcGisUrl("not-a-url")).toBe(false);
    });
  });

  describe("validateArcGisEndpoint", () => {
    beforeEach(() => {
      mockedFetch.mockClear();
    });

    it("should validate a valid ArcGIS endpoint", async () => {
      mockedFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({currentVersion: 10.71}),
      });

      let result = await validateArcGisEndpoint(
        "https://test.com/arcgis/rest/services",
      );
      expect(result).toBe(true);
    });

    it("should invalidate an invalid ArcGIS endpoint", async () => {
      mockedFetch.mockResolvedValue({
        ok: false,
        status: 404,
      });

      let result = await validateArcGisEndpoint(
        "https://test.com/arcgis/rest/services",
      );
      expect(result).toBe(false);
    });

    it("should invalidate an endpoint with a bad response", async () => {
      mockedFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({error: "Invalid endpoint"}),
      });

      let result = await validateArcGisEndpoint(
        "https://test.com/arcgis/rest/services",
      );
      expect(result).toBe(false);
    });

    it("should invalidate an endpoint with an invalid URL format", async () => {
      let result = await validateArcGisEndpoint("not-a-url");
      expect(result).toBe(false);
    });

    it("should invalidate an endpoint that does not match the ArcGIS pattern", async () => {
      let result = await validateArcGisEndpoint("https://test.com/invalid");
      expect(result).toBe(false);
    });

    it("should handle a request timeout", async () => {
      jest.useFakeTimers();
      mockedFetch.mockImplementation(() => new Promise(() => {}));

      let validatePromise = validateArcGisEndpoint(
        "https://test.com/arcgis/rest/services",
      );
      jest.advanceTimersByTime(5000);

      await expect(validatePromise).resolves.toBe(false);
      jest.useRealTimers();
    }, 15000);

    it("should handle a fetch error", async () => {
      mockedFetch.mockRejectedValue(new Error("Network error"));

      let result = await validateArcGisEndpoint(
        "https://test.com/arcgis/rest/services",
      );
      expect(result).toBe(false);
    });
  });
});
