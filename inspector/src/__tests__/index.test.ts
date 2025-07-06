import * as index from '../index';
import { AuthManager } from '../utils/auth';
import { ConfigManager } from '../utils/config';
import { DatabaseManager } from '../utils/database';
import { EndpointDiscovery } from '../utils/discover';
import { EndpointManager } from '../utils/endpoints';
import { ErrorHandler } from '../utils/errors';
import { GraphQLManager } from '../utils/graphql';
import { request } from '../utils/http';
import { ProgressTracker } from '../utils/progress';
import { SchemaInference } from '../utils/schema';
import { validateArcGisEndpoint, isValidArcGisUrl } from '../utils/validation';
import { scrapeServices } from '../commands/scrape';
import { generateTypes } from '../commands/generate';
import { jest } from '@jest/globals';

describe('Index Exports', () => {
  it('should export all expected modules', () => {
    expect(index.AuthManager).toBe(AuthManager);
    expect(index.ConfigManager).toBe(ConfigManager);
    expect(index.DatabaseManager).toBe(DatabaseManager);
    expect(index.EndpointDiscovery).toBe(EndpointDiscovery);
    expect(index.EndpointManager).toBe(EndpointManager);
    expect(index.ErrorHandler).toBe(ErrorHandler);
    expect(index.GraphQLManager).toBe(GraphQLManager);
    expect(index.request).toBe(request);
    expect(index.ProgressTracker).toBe(ProgressTracker);
    expect(index.SchemaInference).toBe(SchemaInference);
    expect(index.validateArcGisEndpoint).toBe(validateArcGisEndpoint);
    expect(index.isValidArcGisUrl).toBe(isValidArcGisUrl);
    expect(index.scrapeServices).toBe(scrapeServices);
    expect(index.generateTypes).toBe(generateTypes);
  });
}); 