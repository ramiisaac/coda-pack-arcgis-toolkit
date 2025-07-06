import { createHash } from 'crypto';
import { config } from 'dotenv';
import keytar from 'keytar';

config();

const SERVICE_NAME = 'arcgis-inspector';

export interface AuthCredentials {
  username: string;
  password: string;
}

export interface TokenInfo {
  token: string;
  expires: number;
  ssl?: boolean;
}

export class AuthManager {
  private static instance: AuthManager;
  private tokens: Map<string, TokenInfo> = new Map();

  private constructor() {}

  static getInstance(): AuthManager {
    if (!this.instance) {
      this.instance = new AuthManager();
    }
    return this.instance;
  }

  async saveCredentials(endpoint: string, credentials: AuthCredentials): Promise<void> {
    const hash = this.hashEndpoint(endpoint);
    await keytar.setPassword(SERVICE_NAME, hash, JSON.stringify(credentials));
  }

  async getCredentials(endpoint: string): Promise<AuthCredentials | null> {
    const hash = this.hashEndpoint(endpoint);
    const stored = await keytar.getPassword(SERVICE_NAME, hash);
    return stored ? JSON.parse(stored) : null;
  }

  async deleteCredentials(endpoint: string): Promise<boolean> {
    const hash = this.hashEndpoint(endpoint);
    return keytar.deletePassword(SERVICE_NAME, hash);
  }

  async generateToken(endpoint: string, credentials: AuthCredentials): Promise<TokenInfo> {
    const tokenEndpoint = `${endpoint}/generateToken`;
    const params = new URLSearchParams({
      username: credentials.username,
      password: credentials.password,
      f: 'json',
      expiration: '60', // 1 hour
      client: 'referer',
      referer: process.env.ARCGIS_REFERER || '*'
    });

    const response = await fetch(tokenEndpoint, {
      method: 'POST',
      body: params,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to generate token: ${response.statusText}`);
    }

    const data = await response.json();
    if (data.error) {
      throw new Error(`Token generation failed: ${data.error.message}`);
    }

    const tokenInfo: TokenInfo = {
      token: data.token,
      expires: data.expires,
      ssl: data.ssl
    };

    this.tokens.set(endpoint, tokenInfo);
    return tokenInfo;
  }

  async getToken(endpoint: string): Promise<string | null> {
    const tokenInfo = this.tokens.get(endpoint);
    if (!tokenInfo) return null;

    // Check if token is expired (with 5 minute buffer)
    if (Date.now() + 300000 > tokenInfo.expires) {
      const credentials = await this.getCredentials(endpoint);
      if (!credentials) return null;

      const newTokenInfo = await this.generateToken(endpoint, credentials);
      return newTokenInfo.token;
    }

    return tokenInfo.token;
  }

  private hashEndpoint(endpoint: string): string {
    return createHash('sha256').update(endpoint).digest('hex');
  }

  async clearAllCredentials(): Promise<void> {
    const creds = await keytar.findCredentials(SERVICE_NAME);
    await Promise.all(creds.map(cred => keytar.deletePassword(SERVICE_NAME, cred.account)));
    this.tokens.clear();
  }

  /**
   * Clears all stored tokens and deletes passwords from the system keychain.
   */
  async clearTokens(): Promise<void> {
    const credentials = await keytar.findCredentials(SERVICE_NAME);
    for (const cred of credentials) {
      await keytar.deletePassword(SERVICE_NAME, cred.account);
    }
    this.tokens.clear();
  }
}

export default AuthManager.getInstance(); 