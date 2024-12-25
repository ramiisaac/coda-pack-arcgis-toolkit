import * as keytar from 'keytar';
import { AuthManager } from '../utils/auth';

jest.mock('keytar');
const mockedKeytar = jest.mocked(keytar);

describe('AuthManager', () => {
  let authManager: AuthManager;
  const credentials = { username: 'testuser', password: 'testpassword' };
  const endpoint = 'https://example.com';

  beforeEach(() => {
    authManager = AuthManager.getInstance();
    jest.clearAllMocks();
  });

  it('should save credentials correctly', async () => {
    await authManager.saveCredentials(endpoint, credentials);
    expect(mockedKeytar.setPassword).toHaveBeenCalledWith(
      'arcgis-inspector',
      expect.any(String),
      expect.any(String)
    );
  });

  it('should retrieve token if cached and valid', async () => {
    const mockToken = 'abc123';
    authManager['tokenCache'].set(endpoint, {
      token: mockToken,
      expiresAt: Date.now() + 3600000
    });

    const token = await authManager.getToken(endpoint);
    expect(token).toBe(mockToken);
  });

  it('should fetch and cache token if not valid', async () => {
    const mockToken = 'newToken';
    mockedKeytar.getPassword.mockResolvedValue(JSON.stringify(credentials));
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ token: mockToken })
    });

    const token = await authManager.getToken(endpoint);
    expect(token).toBe(mockToken);
  });

  it('should delete passwords when clearing tokens', async () => {
    mockedKeytar.deletePassword.mockResolvedValue(true);
    await authManager.clearTokens();
    expect(mockedKeytar.deletePassword).toHaveBeenCalled();
  });
}); 