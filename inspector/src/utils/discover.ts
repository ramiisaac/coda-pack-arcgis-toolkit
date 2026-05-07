import fetch from 'cross-fetch';
import * as fs from 'fs-extra';
import pLimit from 'p-limit';
import * as path from 'path';
import { AuthManager } from './auth';
import configManager from './config';
import { DatabaseManager } from './database';
import { EndpointManager } from './endpoints';
import { ErrorCodes, errorHandler, InspectorError } from './errors';
import { EndpointMetadata } from './types';
import { isValidArcGisUrl, validateArcGisEndpoint } from './validation';

interface City {
  name: string;
  state: string;
}

interface County {
  name: string;
  state: string;
}

interface CountyData {
  CountyName: string;
  State: string;
  FIPS: string;
}

export interface DiscoveryResult {
  name: string;
  category: 'cities' | 'counties';
  urls: string[];
  metadata?: {
    [url: string]: {
      version?: string;
      serviceType?: string;
      description?: string;
    };
  };
}

interface ValidationStats {
  totalChecked: number;
  totalValid: number;
}

interface ProgressCallback {
  onProgress: (entity: string, category: string, found: number, total: number) => void;
  onResult: (result: DiscoveryResult) => void;
  onValidation: (stats: ValidationStats) => void;
  shouldContinue: () => boolean;
}

interface ArcGisSearchResult {
  url: string;
  [key: string]: unknown;
}

export class EndpointDiscovery {
  private static readonly USER_AGENT = 'Mozilla/5.0 (compatible; ArcGISInspector/1.0; +https://github.com/yourusername/inspector)';
  private static readonly SEARCH_DELAY = 500; // Reduced from 2000ms to 500ms
  private static readonly MAX_URLS_PER_ENTITY = 3;
  private static readonly CONCURRENT_REQUESTS = 5; // Number of concurrent requests
  private static instance: EndpointDiscovery;
  private endpointManager: EndpointManager;
  private dbManager: DatabaseManager;
  private authManager: AuthManager;

  private constructor() {
    this.endpointManager = EndpointManager.getInstance();
    this.dbManager = DatabaseManager.getInstance();
    this.authManager = AuthManager.getInstance();
  }

  static getInstance(): EndpointDiscovery {
    if (!this.instance) {
      this.instance = new EndpointDiscovery();
    }
    return this.instance;
  }

  static async findGisServices(
    placeName: string, 
    state: string,
    progress: ProgressCallback
  ): Promise<{ urls: string[]; metadata: { [url: string]: unknown } }> {
    const commonDomains = [
      'gis.{place}.{state}.us',
      'gis.{place}.gov',
      'gis.{state}.gov/{place}',
      'maps.{place}.gov',
      'maps.{place}.{state}.us',
      'data.{place}.gov',
      'data.{place}.{state}.us'
    ];

    const links: string[] = [];
    const metadata: { [url: string]: unknown } = {};
    const formattedPlace = placeName.toLowerCase().replace(/\s+/g, '');
    const formattedState = state.toLowerCase();
    const limit = pLimit(this.CONCURRENT_REQUESTS);
    let totalChecked = 0;
    let totalValid = 0;

    // Generate all possible URLs first
    const allUrls = commonDomains.flatMap(pattern => {
      const domain = pattern
        .replace('{place}', formattedPlace)
        .replace('{state}', formattedState);

      return [
        `https://${domain}/arcgis/rest/services`,
        `https://${domain}/server/rest/services`,
        `https://${domain}/gis/rest/services`
      ];
    });

    // Check all URLs concurrently with rate limiting
    const checkPromises = allUrls.map(url => 
      limit(async () => {
        if (!progress.shouldContinue() || links.length >= this.MAX_URLS_PER_ENTITY) {
          return;
        }

        try {
          totalChecked++;
          const validation = await validateArcGisEndpoint(url, 3000);
          if (validation.isValid) {
            totalValid++;
            links.push(url);
            if (validation.metadata) {
              metadata[url] = validation.metadata;
            }
          }
          progress.onValidation({ totalChecked, totalValid });
        } catch {
          totalChecked++;
          progress.onValidation({ totalChecked, totalValid });
        }
      })
    );

    await Promise.all(checkPromises);

    // If we haven't found enough endpoints, try ArcGIS Online search
    if (progress.shouldContinue() && links.length < this.MAX_URLS_PER_ENTITY) {
      try {
        const searchUrl = `https://www.arcgis.com/sharing/rest/search?q=${encodeURIComponent(`${placeName} ${state} services`)}+type:("Map Service" OR "Feature Service")&f=json`;
        const response = await fetch(searchUrl, {
          headers: {
            'User-Agent': this.USER_AGENT,
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          if (data.results) {
            const searchPromises = (data.results as ArcGisSearchResult[])
              .filter(result => result.url && isValidArcGisUrl(result.url))
              .map(result => 
                limit(async () => {
                  if (!progress.shouldContinue() || links.length >= this.MAX_URLS_PER_ENTITY) {
                    return;
                  }

                  try {
                    totalChecked++;
                    const validation = await validateArcGisEndpoint(result.url, 3000);
                    if (validation.isValid) {
                      totalValid++;
                      links.push(result.url);
                      if (validation.metadata) {
                        metadata[result.url] = validation.metadata;
                      }
                    }
                    progress.onValidation({ totalChecked, totalValid });
                  } catch {
                    totalChecked++;
                    progress.onValidation({ totalChecked, totalValid });
                  }
                })
              );

            await Promise.all(searchPromises);
          }
        }
      } catch {
        // Ignore failed requests
      }
    }

    return {
      urls: [...new Set(links)], // Remove duplicates
      metadata
    };
  }
  
  static async loadPlacesData(): Promise<{ cities: City[]; counties: County[] }> {
    const citiesPath = path.join(process.cwd(), 'data', 'cities.json');
    const countiesPath = path.join(process.cwd(), 'data', 'county_codes.json');
    
    try {
      // Check if files exist
      if (!await fs.pathExists(citiesPath)) {
        throw new Error('Cities data file not found. Please ensure data/cities.json exists.');
      }
      if (!await fs.pathExists(countiesPath)) {
        throw new Error('Counties data file not found. Please ensure data/county_codes.json exists.');
      }

      const citiesData = await fs.readJSON(citiesPath);
      const countiesData: Record<string, CountyData> = await fs.readJSON(countiesPath);
      
      // Process cities data - format is { "data": [["CityName", "State"], ...] }
      const cities: City[] = citiesData.data.map((city: [string, string]) => ({
        name: city[0],
        state: city[1]
      }));
      
      // Process counties data - format is { "county_id": { "CountyName": "...", "State": "..." } }
      const counties: County[] = Object.values(countiesData).map(county => ({
        name: county.CountyName,
        state: county.State
      }));
      
      if (cities.length === 0) {
        throw new Error('No cities found in cities.json');
      }
      if (counties.length === 0) {
        throw new Error('No counties found in county_codes.json');
      }
      
      return { cities, counties };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to load places data: ${error.message}`);
      }
      throw new Error('Failed to load places data: Unknown error');
    }
  }
  
  static async discoverEndpoints(
    progress: ProgressCallback
  ): Promise<DiscoveryResult[]> {
    const results: DiscoveryResult[] = [];
    const { cities, counties } = await this.loadPlacesData();
    const limit = pLimit(2); // Process 2 entities at a time
    
    // Process cities and counties concurrently
    const processEntity = async (
      entity: { name: string; state: string },
      category: 'cities' | 'counties',
      index: number,
      total: number
    ) => {
      if (!progress.shouldContinue()) return;
      
      progress.onProgress(
        `${entity.name}, ${entity.state}`,
        category,
        index + 1,
        total
      );

      const { urls, metadata } = await this.findGisServices(entity.name, entity.state, progress);
      if (urls.length > 0) {
        const result = {
          name: `${entity.name}, ${entity.state}`,
          category,
          urls,
          metadata
        };
        results.push(result);
        progress.onResult(result);
      }
      
      await new Promise(resolve => setTimeout(resolve, this.SEARCH_DELAY));
    };

    // Process cities and counties in parallel
    const cityPromises = cities.map((city, index) =>
      limit(() => processEntity(city, 'cities', index, cities.length))
    );

    const countyPromises = counties.map((county, index) =>
      limit(() => processEntity(county, 'counties', index, counties.length))
    );

    await Promise.all([...cityPromises, ...countyPromises]);
    
    return results;
  }
  
  static async updateConfig(results: DiscoveryResult[]): Promise<void> {
    const config = configManager.getConfig();
    
    for (const result of results) {
      for (const url of result.urls) {
        const id = result.name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
        const endpoint = {
          name: result.name,
          url: url,
          category: result.category,
          metadata: result.metadata?.[url] ? { [url]: result.metadata[url] } : undefined
        };
        
        if (!config.endpoints[result.category]) {
          config.endpoints[result.category] = {};
        }
        
        config.endpoints[result.category][id] = endpoint;
      }
    }
    
    await configManager.saveConfig();
  }

  /**
   * Discovers a single endpoint and saves it to the database.
   * @param url The URL of the endpoint to discover.
   * @returns A promise that resolves to the discovered endpoint metadata, or undefined if an error occurred.
   */
  async discoverEndpoint(url: string): Promise<EndpointMetadata | undefined> {
    try {
      let endpoint: EndpointMetadata | undefined;
      if (url.endsWith('MapServer') || url.endsWith('FeatureServer')) {
        const serviceInfo = await this.endpointManager.getServiceInfo(url);
        endpoint = this.endpointManager.transformServiceMetadata(serviceInfo);
      } else if (url.endsWith('WMSServer')) {
        const capabilities = await this.endpointManager.getWMSCapabilities(url);
        endpoint = {
          id: url,
          url,
          name: 'WMS Service',
          serviceType: 'WMS',
          capabilities,
        };
      } else if (url.endsWith('WFSServer')) {
        const capabilities = await this.endpointManager.getWFSCapabilities(url);
        endpoint = {
          id: url,
          url,
          name: 'WFS Service',
          serviceType: 'WFS',
          capabilities,
        };
      } else if (url.endsWith('Portal')) {
        const portalInfo = await this.endpointManager.getPortalItemInfo(url);
        endpoint = {
          id: url,
          url,
          name: 'Portal Item',
          serviceType: 'Portal',
          portalInfo,
        };
      }

      if (endpoint) {
        await this.dbManager.saveService(endpoint);
        return endpoint;
      }
    } catch (error) {
      this.handleError(error);
    }
    return undefined;
  }

  private handleError(error: unknown): void {
    if (error instanceof Error) {
      errorHandler.handleError(new InspectorError(ErrorCodes.NETWORK, 'Failed to discover endpoints', error));
    } else {
      errorHandler.handleError(new InspectorError(ErrorCodes.NETWORK, 'Unknown error occurred while discovering endpoints'));
    }
  }
} 
