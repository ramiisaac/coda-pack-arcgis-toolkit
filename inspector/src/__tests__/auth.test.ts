import { jest } from '@jest/globals';
import keytar from 'keytar';
import { AuthCredentials, AuthManager, TokenInfo } from '../utils/auth';

type AuthManagerWithTokens = AuthManager & {
  tokens: Map<string, TokenInfo>;
};

// Mock keytar module
jest.mock('keytar');
const mockedKeytar = keytar as jest.Mocked<typeof keytar>;

describe('AuthManager', () => {
  let authManager: AuthManagerWithTokens;

  beforeEach(() => {
    authManager = AuthManager.getInstance() as AuthManagerWithTokens;
    jest.clearAllMocks();
  });

  it('should save credentials correctly', async () => {
    const credentials: AuthCredentials = { username: 'testuser', password: 'testpassword' };
    mockedKeytar.setPassword.mockResolvedValue();

    await authManager.saveCredentials('https://example.com', credentials);
    expect(mockedKeytar.setPassword).toHaveBeenCalledWith('inspector-service', 'https://example.com', 'securepassword');
  });

  it('should retrieve token if cached and valid', async () => {
    const endpoint = 'https://example.com/arcgis';
    const tokenInfo: TokenInfo = { token: 'abc123', expires: Date.now() + 10000 };
    authManager.tokens.set(endpoint, tokenInfo);

    const token = await authManager.getToken(endpoint);
    expect(token).toBe('abc123');
    expect(mockedKeytar.getPassword).not.toHaveBeenCalled();
  });

  it('should fetch and cache token if not valid', async () => {
    const endpoint = 'https://example.com/arcgis';
    mockedKeytar.getPassword.mockResolvedValue(null);
    mockedKeytar.setPassword.mockResolvedValue();

    // Mock the fetch implementation if AuthManager uses fetch to get token
    // For example:
    // jest.spyOn(global, 'fetch').mockResolvedValue(new Response(JSON.stringify({ token: 'newToken' })));

    const token = await authManager.getToken(endpoint);
    expect(token).toBe('newToken'); // Adjust based on your implementation
    expect(mockedKeytar.setPassword).toHaveBeenCalled();
  });

  it('should delete passwords when clearing tokens', async () => {
    const creds = [
      { account: 'user1@example.com', password: 'pass1' },
      { account: 'user2@example.com', password: 'pass2' },
    ];
    mockedKeytar.findCredentials.mockResolvedValue(creds);

    await authManager.clearTokens();
    expect(mockedKeytar.deletePassword).toHaveBeenCalledTimes(2);
    expect(authManager.tokens.size).toBe(0);
  });
});
