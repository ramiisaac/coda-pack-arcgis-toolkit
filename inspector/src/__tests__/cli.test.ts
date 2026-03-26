import { Command } from 'commander';
import inquirer from 'inquirer';
import { interactive } from '../cli';
import { scrapeServices } from '../commands/scrape';
import { generateTypes } from '../commands/generate';
import { EndpointDiscovery } from '../utils/discover';
import configManager from '../utils/config';
import { jest } from '@jest/globals';

// Mock commander
jest.mock('commander', () => ({
  Command: jest.fn(() => ({
    name: jest.fn().mockReturnThis(),
    description: jest.fn().mockReturnThis(),
    version: jest.fn().mockReturnThis(),
    command: jest.fn().mockReturnThis(),
    action: jest.fn().mockReturnThis(),
    parse: jest.fn().mockReturnThis()
  }))
}));

// Mock inquirer
jest.mock('inquirer', () => ({
  prompt: jest.fn()
}));

// Mock scrapeServices
jest.mock('../commands/scrape', () => ({
  scrapeServices: jest.fn()
}));

// Mock generateTypes
jest.mock('../commands/generate', () => ({
  generateTypes: jest.fn()
}));

// Mock EndpointDiscovery
jest.mock('../utils/discover', () => ({
  EndpointDiscovery: {
    discoverEndpoints: jest.fn()
  }
}));

// Mock configManager
jest.mock('../utils/config', () => ({
  loadConfig: jest.fn(),
  saveConfig: jest.fn(),
  getConfig: jest.fn(() => ({
    defaults: {
      concurrent: 5,
      timeout: 30000,
      output: './output'
    },
    endpoints: {}
  })),
  addEndpoint: jest.fn()
}));

const mockedCommand = Command as jest.MockedClass<typeof Command>;
const mockedInquirer = inquirer as jest.Mocked<typeof inquirer>;
const mockedScrapeServices = scrapeServices as jest.MockedFunction<typeof scrapeServices>;
const mockedGenerateTypes = generateTypes as jest.MockedFunction<typeof generateTypes>;
const mockedEndpointDiscovery = EndpointDiscovery as jest.Mocked<typeof EndpointDiscovery>;
const mockedConfigManager = configManager as jest.Mocked<typeof configManager>;

describe('CLI', () => {
  let mockCommand: jest.Mocked<Command>;

  beforeEach(() => {
    mockCommand = new mockedCommand() as jest.Mocked<Command>;
    mockedInquirer.prompt.mockClear();
    mockedScrapeServices.mockClear();
    mockedGenerateTypes.mockClear();
    mockedEndpointDiscovery.discoverEndpoints.mockClear();
    mockedConfigManager.loadConfig.mockClear();
    mockedConfigManager.saveConfig.mockClear();
    mockedConfigManager.addEndpoint.mockClear();
  });

  it('should initialize commander', () => {
    expect(mockCommand.name).toHaveBeenCalledWith('inspector');
    expect(mockCommand.description).toHaveBeenCalled();
    expect(mockCommand.version).toHaveBeenCalledWith('1.0.0');
    expect(mockCommand.command).toHaveBeenCalledWith('interactive');
    expect(mockCommand.command).toHaveBeenCalledWith('discover');
  });

  it('should run interactive mode', async () => {
    mockedInquirer.prompt
      .mockResolvedValueOnce({ action: 'scrape' })
      .mockResolvedValueOnce({ endpoint: 'new', url: 'https://test.com/arcgis', concurrent: 5, timeout: 30000, output: './output' })
      .mockResolvedValueOnce({ again: false });

    await interactive();
    expect(mockedScrapeServices).toHaveBeenCalled();
  });

  it('should run interactive mode and generate types', async () => {
    mockedInquirer.prompt
      .mockResolvedValueOnce({ action: 'generate' })
      .mockResolvedValueOnce({ inputFile: './test.json', output: './output' })
      .mockResolvedValueOnce({ again: false });

    await interactive();
    expect(mockedGenerateTypes).toHaveBeenCalled();
  });

  it('should run interactive mode and discover endpoints', async () => {
    mockedInquirer.prompt
      .mockResolvedValueOnce({ action: 'discover' })
      .mockResolvedValueOnce({ save: 'yes' })
      .mockResolvedValueOnce({ again: false });

    await interactive();
    expect(mockedEndpointDiscovery.discoverEndpoints).toHaveBeenCalled();
  });

  it('should handle errors during interactive mode', async () => {
    mockedInquirer.prompt.mockRejectedValue(new Error('Test error'));
    await expect(interactive()).rejects.toThrow('Test error');
  });

  it('should exit interactive mode', async () => {
    mockedInquirer.prompt.mockResolvedValueOnce({ action: 'exit' });
    await interactive();
    expect(process.exit).toHaveBeenCalledWith(0);
  });

  it('should run discovery mode', async () => {
    mockedInquirer.prompt.mockResolvedValueOnce({ save: 'yes' });
    await interactive();
    expect(mockedEndpointDiscovery.discoverEndpoints).toHaveBeenCalled();
  });
}); 
