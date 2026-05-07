import {readFileSync, writeFileSync} from "fs";
import {dump, load} from "js-yaml";
import {Schema, validate} from "jsonschema";
import {join} from "path";
import {ConfigError} from "./errors";
import {printError} from "./logger";

export interface Endpoint {
  id?: string;
  name: string;
  url: string;
  category: string;
  data_portal?: string;
  open_data?: string;
  metadata?: {
    [url: string]: {
      version?: string;
      serviceType?: string;
      description?: string;
    };
  };
}

export interface ConfigDefaults {
  concurrent: number;
  timeout: number;
  output: string;
}

export interface Config {
  defaults: ConfigDefaults;
  endpoints: {
    [category: string]: {
      [id: string]: Endpoint;
    };
  };
}

const configSchema: Schema = {
  type: "object",
  required: ["defaults", "endpoints"],
  properties: {
    defaults: {
      type: "object",
      required: ["concurrent", "timeout", "output"],
      properties: {
        concurrent: {type: "number", minimum: 1},
        timeout: {type: "number", minimum: 1},
        output: {type: "string"},
      },
    },
    endpoints: {
      type: "object",
      patternProperties: {
        "^[a-zA-Z0-9_-]+$": {
          type: "object",
          patternProperties: {
            "^[a-zA-Z0-9_-]+$": {
              type: "object",
              required: ["name", "url"],
              properties: {
                name: {type: "string"},
                url: {type: "string", format: "uri"},
                category: {type: "string"},
                data_portal: {type: "string", format: "uri"},
                open_data: {type: "string", format: "uri"},
                metadata: {
                  type: "object",
                  properties: {
                    version: {type: "string"},
                    serviceType: {type: "string"},
                    description: {type: "string"},
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};

export class ConfigManager {
  private static instance: ConfigManager;
  private config: Config | null = null;
  private configPath: string = "inspector.config.yml";

  private constructor() {}

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  async loadConfig(path?: string): Promise<void> {
    try {
      this.configPath = path || this.configPath;
      const configFile = readFileSync(
        join(process.cwd(), this.configPath),
        "utf8",
      );
      const parsedConfig = load(configFile) as Config;

      // Validate the config against the schema
      const validationResult = validate(parsedConfig, configSchema);
      if (!validationResult.valid) {
        const errors = validationResult.errors
          .map(err => `${err.property}: ${err.message}`)
          .join("\n");
        printError("Configuration validation errors:\n", errors);
        throw new ConfigError("Invalid configuration file", {errors});
      }

      this.config = parsedConfig;
    } catch (error) {
      if (error instanceof ConfigError) throw error;
      throw new ConfigError("Failed to load configuration", {cause: error});
    }
  }

  async saveConfig(): Promise<void> {
    try {
      if (!this.config) {
        throw new ConfigError("No configuration loaded");
      }

      const configYaml = dump(this.config, {
        indent: 2,
        lineWidth: -1,
        noRefs: true,
      });

      writeFileSync(join(process.cwd(), this.configPath), configYaml, "utf8");
    } catch (error) {
      throw new ConfigError("Failed to save configuration", {cause: error});
    }
  }

  getDefaults(): ConfigDefaults {
    if (!this.config) {
      throw new ConfigError("Configuration not loaded");
    }
    return this.config.defaults;
  }

  setDefaults(defaults: Partial<ConfigDefaults>): void {
    if (!this.config) {
      throw new ConfigError("Configuration not loaded");
    }
    this.config.defaults = {...this.config.defaults, ...defaults};
  }

  listEndpoints(): Endpoint[] {
    if (!this.config) {
      throw new ConfigError("Configuration not loaded");
    }

    const endpoints: Endpoint[] = [];
    for (const [category, categoryEndpoints] of Object.entries(
      this.config.endpoints,
    )) {
      for (const [id, endpoint] of Object.entries(categoryEndpoints)) {
        endpoints.push({...endpoint, id, category});
      }
    }
    return endpoints;
  }

  getEndpoint(category: string, id: string): Endpoint {
    if (!this.config) {
      throw new ConfigError("Configuration not loaded");
    }

    const endpoint = this.config.endpoints[category]?.[id];
    if (!endpoint) {
      throw new ConfigError(`Endpoint not found: ${category}/${id}`);
    }

    return {...endpoint, id, category};
  }

  addEndpoint(endpoint: Endpoint): void {
    if (!this.config) {
      throw new ConfigError("Configuration not loaded");
    }

    const {category} = endpoint;
    if (!this.config.endpoints[category]) {
      this.config.endpoints[category] = {};
    }

    const id = endpoint.id || this.generateEndpointId(endpoint.name);
    this.config.endpoints[category][id] = {...endpoint};
  }

  updateEndpoint(
    category: string,
    id: string,
    updates: Partial<Endpoint>,
  ): void {
    if (!this.config) {
      throw new ConfigError("Configuration not loaded");
    }

    const endpoint = this.config.endpoints[category]?.[id];
    if (!endpoint) {
      throw new ConfigError(`Endpoint not found: ${category}/${id}`);
    }

    this.config.endpoints[category][id] = {...endpoint, ...updates};
  }

  removeEndpoint(category: string, id: string): void {
    if (!this.config) {
      throw new ConfigError("Configuration not loaded");
    }

    if (!this.config.endpoints[category]?.[id]) {
      throw new ConfigError(`Endpoint not found: ${category}/${id}`);
    }

    delete this.config.endpoints[category][id];
    if (Object.keys(this.config.endpoints[category]).length === 0) {
      delete this.config.endpoints[category];
    }
  }

  validateConfig(): boolean {
    if (!this.config) return false;
    return validate(this.config, configSchema).valid;
  }

  private generateEndpointId(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
  }

  getConfig(): Config {
    if (!this.config) {
      throw new ConfigError("Configuration not loaded");
    }
    return this.config;
  }
}

export default ConfigManager.getInstance();
