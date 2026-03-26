import {jest} from "@jest/globals";

jest.mock("../utils/config", () => ({
  ConfigManager: {
    getInstance: jest.fn().mockReturnValue({
      getDefaults: jest.fn().mockReturnValue({
        outputDir: "./output",
        format: "json",
        timeout: 5000,
      }),
    }),
  },
}));

describe("CLI", () => {
  let mockExit: jest.SpyInstance;
  let mockConsoleError: jest.SpyInstance;

  beforeEach(() => {
    mockExit = jest
      .spyOn(process, "exit")
      .mockImplementation((_code?: number) => undefined as never);
    mockConsoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
  });

  afterEach(() => {
    mockExit.mockRestore();
    mockConsoleError.mockRestore();
    jest.clearAllMocks();
  });

  it("should handle command line arguments correctly", async () => {
    process.argv = [
      "node",
      "cli.js",
      "scrape",
      "--url",
      "https://test.com/arcgis/rest/services",
    ];

    await import("../cli");

    expect(mockExit).not.toHaveBeenCalled();
  });

  it("should handle errors gracefully", async () => {
    process.argv = ["node", "cli.js", "invalid-command"];

    await import("../cli");

    expect(mockConsoleError).toHaveBeenCalled();
    expect(mockExit).toHaveBeenCalledWith(1);
  });
});
