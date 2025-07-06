import { jest } from '@jest/globals';
import fetch from 'cross-fetch';
import * as fs from 'fs-extra';
import { generateTypes } from '../commands/generate';
import { scrapeServices } from '../commands/scrape';
import { ProgressTracker } from '../utils/progress';

// Mock cross-fetch
jest.mock('cross-fetch', () => jest.fn());

// Mock fs-extra
jest.mock('fs-extra', () => ({
  mkdir: jest.fn(async () => {}),
  writeFile: jest.fn(async () => {}),
  copy: jest.fn(async () => {})
}));

// Mock generateTypes
jest.mock('../commands/generate', () => ({
  generateTypes: jest.fn(async () => {})
}));

// Mock ProgressTracker
jest.mock('../utils/progress', () => ({
  ProgressTracker: jest.fn(() => ({
    start: jest.fn(),
    succeed: jest.fn(),
    fail: jest.fn(),
    stop: jest.fn(),
    incrementTotal: jest.fn(),
    incrementCompleted: jest.fn(),
    incrementFailed: jest.fn(),
    updateServiceStats: jest.fn(),
    getFinalStats: jest.fn(() => ({
      total: 1,
      completed: 1,
      failed: 0,
      services: 1,
      folders: 0,
      layers: 0,
    })),
    elapsedTime: 1000
  }))
}));

const mockedFetch = fetch as jest.MockedFunction<typeof fetch>;
const mockedFs = fs as jest.Mocked<typeof fs>;
const mockedGenerateTypes = generateTypes as jest.MockedFunction<typeof generateTypes>;
const mockedProgressTracker = ProgressTracker as jest.MockedClass<typeof ProgressTracker>;

describe('scrapeServices', () => {
  let mockProgress: any;

  beforeEach(() => {
    mockedFetch.mockClear();
    mockedFs.mkdir.mockClear();
    mockedFs.writeFile.mockClear();
    mockedFs.copy.mockClear();
    mockedGenerateTypes.mockClear();
    mockProgress = new mockedProgressTracker();
  });

  it('should scrape services successfully', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        services: [{ name: 'TestService', type: 'MapServer' }],
        folders: [],
        layers: []
      })
    } as any);

    await scrapeServices('https://test.com/arcgis/rest/services', {
      concurrent: '5',
      timeout: '30000',
      output: './output'
    });

    expect(mockedFs.mkdir).toHaveBeenCalled();
    expect(mockedFs.writeFile).toHaveBeenCalled();
    expect(mockedGenerateTypes).toHaveBeenCalled();
    expect(mockProgress.succeed).toHaveBeenCalled();
  });

  it('should handle errors during scraping', async () => {
    mockedFetch.mockRejectedValue(new Error('Test error'));
    mockedFs.writeFile.mockResolvedValue(undefined);
    await expect(scrapeServices('https://test.com/arcgis/rest/services', {
      concurrent: '5',
      timeout: '30000',
      output: './output'
    })).rejects.toThrow();
    expect(mockProgress.fail).toHaveBeenCalled();
  });

  it('should handle a failed fetch', async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found'
    } as any);
    await expect(scrapeServices('https://test.com/arcgis/rest/services', {
      concurrent: '5',
      timeout: '30000',
      output: './output'
    })).rejects.toThrow();
    expect(mockProgress.fail).toHaveBeenCalled();
  });

  it('should handle a timeout', async () => {
    mockedFetch.mockImplementation(() => new Promise(() => {}));
    await expect(scrapeServices('https://test.com/arcgis/rest/services', {
      concurrent: '5',
      timeout: '10',
      output: './output'
    })).rejects.toThrow();
    expect(mockProgress.fail).toHaveBeenCalled();
  });
}); 