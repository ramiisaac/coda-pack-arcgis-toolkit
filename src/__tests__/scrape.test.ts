import * as fs from "fs/promises";
import {scrapeEndpoint} from "../commands/scrape";

jest.mock("fs/promises");
const mockedFs = jest.mocked(fs);

describe("Scrape Command", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should scrape endpoint data successfully", async () => {
    mockedFs.writeFile.mockResolvedValue(void 0);

    let result = await scrapeEndpoint(
      "https://test.com/arcgis/rest/services/test",
    );
    expect(result).toBeDefined();
    expect(mockedFs.writeFile).toHaveBeenCalled();
  });

  it("should handle scraping errors", async () => {
    mockedFs.writeFile.mockRejectedValue(new Error("Write failed"));

    await expect(scrapeEndpoint("https://invalid.com")).rejects.toThrow();
  });
});
