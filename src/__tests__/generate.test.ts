import * as fs from "fs-extra";
import {generateTypes} from "../../inspector/src/commands/generate";

jest.mock("fs-extra");
const mockedFs = jest.mocked(fs);

describe("Generate Command", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should generate types successfully", async () => {
    mockedFs.writeFile.mockResolvedValue(void 0);
    mockedFs.readFile.mockResolvedValue('{"test": "data"}');
    mockedFs.mkdirpSync.mockReturnValue(void 0);
    mockedFs.copy.mockResolvedValue(void 0);

    await expect(generateTypes("test-input.json", {
      output: "./test-output",
    })).resolves.not.toThrow();
    expect(mockedFs.writeFile).toHaveBeenCalled();
  });

  it("should handle generation errors", async () => {
    mockedFs.readFile.mockRejectedValue(new Error("File not found"));

    await expect(
      generateTypes("non-existent.json", {output: "./test-output"}),
    ).rejects.toThrow();
  });
});
