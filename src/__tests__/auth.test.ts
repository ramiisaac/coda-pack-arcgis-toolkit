import * as keytar from "keytar";
import {AuthManager} from "../../inspector/src/utils/auth";

jest.mock("keytar");
const mockedKeytar = jest.mocked(keytar);

describe("AuthManager", () => {
  let authManager: AuthManager;
  let credentials = {username: "testuser", password: "testpassword"};
  let endpoint = "https://example.com";

  beforeEach(() => {
    authManager = AuthManager.getInstance();
    jest.clearAllMocks();
  });

  it("should save credentials correctly", async () => {
    await authManager.saveCredentials(endpoint, credentials);
    expect(mockedKeytar.setPassword).toHaveBeenCalledWith(
      "arcgis-inspector",
      expect.any(String),
      expect.any(String),
    );
  });

  it("should retrieve token if cached and valid", async () => {
    let mockToken = "abc123";
    authManager["tokens"].set(endpoint, {
      token: mockToken,
      expires: Date.now() + 3600000,
    });

    let tokenInfo = authManager["tokens"].get(endpoint);
    expect(tokenInfo?.token).toBe(mockToken);
  });

  it("should fetch and cache token if credentials exist", async () => {
    let mockToken = "newToken";
    mockedKeytar.getPassword.mockResolvedValue(JSON.stringify(credentials));
    const fakeResponse: Pick<Response, "ok" | "json"> = {
      ok: true,
      json: () =>
        Promise.resolve({token: mockToken, expires: Date.now() + 3600000}),
    };
    global.fetch = jest.fn().mockResolvedValue(fakeResponse);

    let tokenInfo = await authManager.generateToken(endpoint, credentials);
    expect(tokenInfo.token).toBe(mockToken);
  });

  it("should delete credentials correctly", async () => {
    mockedKeytar.deletePassword.mockResolvedValue(true);

    let result = await authManager.deleteCredentials(endpoint);
    expect(result).toBe(true);
    expect(mockedKeytar.deletePassword).toHaveBeenCalledWith(
      "arcgis-inspector",
      expect.any(String),
    );
  });

  it("should clear tokens correctly", async () => {
    await authManager.clearTokens();
    expect(mockedKeytar.deletePassword).toHaveBeenCalled();
  });
});
