import * as fs from 'fs-extra';
import * as yaml from 'js-yaml';
import * as path from 'path';

interface Endpoint {
  name: string;
  url: string;
  open_data?: string;
  data_portal?: string;
  category?: string;
}

interface EndpointsConfig {
  [category: string]: {
    [id: string]: Endpoint;
  };
}

interface Config {
  defaults: {
    concurrent: number;
    timeout: number;
    output: string;
  };
  endpoints: EndpointsConfig;
}

export default class ConfigManager {
  private static instance: ConfigManager;
  private config: Config | null = null;
  private configPath: string | null = null;

  private constructor() {}

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  async loadConfig(configPath?: string): Promise<void> {
    this.configPath = configPath || path.join(process.cwd(), 'inspector.config.yml');
    
    try {
      const content = await fs.readFile(this.configPath, 'utf8');
      this.config = yaml.load(content) as Config;
    } catch (error) {
      // If config file doesn't exist, create a default one
      this.config = {
        defaults: {
          concurrent: 25,
          timeout: 15000,
          output: './output'
        },
        endpoints: {}
      };
      await this.saveConfig();
    }
  }

  async saveConfig(): Promise<void> {
    if (!this.config || !this.configPath) {
      throw new Error('Config not loaded');
    }

    const content = yaml.dump(this.config, {
      indent: 2,
      lineWidth: -1,
      sortKeys: true
    });

    await fs.writeFile(this.configPath, content, 'utf8');
  }

  getConfig(): Config {
    if (!this.config) {
      throw new Error('Config not loaded');
    }
    return this.config;
  }

  getDefaults() {
    if (!this.config) {
      throw new Error('Config not loaded');
    }
    return this.config.defaults;
  }

  getEndpoint(category: string, id: string): Endpoint {
    if (!this.config) {
      throw new Error('Config not loaded');
    }
    
    const categoryEndpoints = this.config.endpoints[category];
    if (!categoryEndpoints) {
      throw new Error(`Category "${category}" not found`);
    }
    
    const endpoint = categoryEndpoints[id];
    if (!endpoint) {
      throw new Error(`Endpoint "${id}" not found in category "${category}"`);
    }
    
    return endpoint;
  }

  listEndpoints(): Array<Endpoint & { category: string; id: string }> {
    if (!this.config) {
      throw new Error('Config not loaded');
    }

    const endpoints: Array<Endpoint & { category: string; id: string }> = [];
    
    for (const [category, categoryEndpoints] of Object.entries(this.config.endpoints)) {
      for (const [id, endpoint] of Object.entries(categoryEndpoints)) {
        endpoints.push({
          ...endpoint,
          category,
          id
        });
      }
    }
    
    return endpoints;
  }
} 