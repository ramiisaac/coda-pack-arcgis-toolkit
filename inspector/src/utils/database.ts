import Database from "better-sqlite3";
import {join} from "path";
import {errorHandler} from "./errors";

export interface ServiceMetadata {
  id: string;
  url: string;
  name: string;
  category: string;
  version?: string;
  serviceType?: string;
  description?: string;
  lastChecked: number;
  isHealthy: boolean;
  responseTime?: number;
}

export interface DiscoveryCache {
  id: string;
  query: string;
  results: string; // JSON string
  timestamp: number;
  expiresAt: number;
}

interface ServiceRow {
  id: string;
  url: string;
  name: string;
  category: string;
  version: string | null;
  serviceType: string | null;
  description: string | null;
  lastChecked: number;
  isHealthy: number;
  responseTime: number | null;
  created_at: number;
  updated_at: number;
}

function toServiceMetadata(row: ServiceRow): ServiceMetadata {
  return {
    id: row.id,
    url: row.url,
    name: row.name,
    category: row.category,
    version: row.version ?? undefined,
    serviceType: row.serviceType ?? undefined,
    description: row.description ?? undefined,
    lastChecked: row.lastChecked,
    isHealthy: Boolean(row.isHealthy),
    responseTime: row.responseTime ?? undefined,
  };
}

export class DatabaseManager {
  private static instance: DatabaseManager;
  private db: Database.Database;
  private initialized: boolean = false;

  private constructor() {
    this.db = new Database(join(process.cwd(), "inspector.db"), {
      verbose: process.env.INSPECTOR_DEBUG
        ? msg => process.stderr.write(`[sqlite] ${msg}\n`)
        : undefined,
    });
  }

  static getInstance(): DatabaseManager {
    if (!this.instance) {
      this.instance = new DatabaseManager();
    }
    return this.instance;
  }

  async initialize(): Promise<void> {
    if (this.initialized) return;

    try {
      // Create tables if they don't exist
      this.db.exec(`
        CREATE TABLE IF NOT EXISTS services (
          id TEXT PRIMARY KEY,
          url TEXT UNIQUE NOT NULL,
          name TEXT NOT NULL,
          category TEXT NOT NULL,
          version TEXT,
          serviceType TEXT,
          description TEXT,
          lastChecked INTEGER NOT NULL,
          isHealthy BOOLEAN NOT NULL,
          responseTime INTEGER,
          created_at INTEGER DEFAULT (strftime('%s', 'now')),
          updated_at INTEGER DEFAULT (strftime('%s', 'now'))
        );

        CREATE TABLE IF NOT EXISTS discovery_cache (
          id TEXT PRIMARY KEY,
          query TEXT NOT NULL,
          results TEXT NOT NULL,
          timestamp INTEGER NOT NULL,
          expiresAt INTEGER NOT NULL,
          created_at INTEGER DEFAULT (strftime('%s', 'now'))
        );

        CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
        CREATE INDEX IF NOT EXISTS idx_services_healthy ON services(isHealthy);
        CREATE INDEX IF NOT EXISTS idx_discovery_expires ON discovery_cache(expiresAt);
      `);

      this.initialized = true;
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  // Service Metadata Methods
  async saveService(metadata: ServiceMetadata): Promise<void> {
    try {
      const stmt = this.db.prepare(`
        INSERT OR REPLACE INTO services (
          id, url, name, category, version, serviceType, description,
          lastChecked, isHealthy, responseTime, updated_at
        ) VALUES (
          ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, strftime('%s', 'now')
        )
      `);

      stmt.run(
        metadata.id,
        metadata.url,
        metadata.name,
        metadata.category,
        metadata.version,
        metadata.serviceType,
        metadata.description,
        metadata.lastChecked,
        metadata.isHealthy ? 1 : 0,
        metadata.responseTime,
      );
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  async getService(id: string): Promise<ServiceMetadata | null> {
    try {
      const stmt = this.db.prepare("SELECT * FROM services WHERE id = ?");
      const result = stmt.get(id) as ServiceRow | undefined;

      if (!result) return null;

      return toServiceMetadata(result);
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  async listServices(filters?: {
    category?: string;
    isHealthy?: boolean;
    updatedSince?: number;
  }): Promise<ServiceMetadata[]> {
    try {
      let query = "SELECT * FROM services";
      const params: unknown[] = [];
      const conditions: string[] = [];

      if (filters) {
        if (filters.category) {
          conditions.push("category = ?");
          params.push(filters.category);
        }
        if (filters.isHealthy !== undefined) {
          conditions.push("isHealthy = ?");
          params.push(filters.isHealthy ? 1 : 0);
        }
        if (filters.updatedSince) {
          conditions.push("updated_at > ?");
          params.push(filters.updatedSince);
        }
      }

      if (conditions.length > 0) {
        query += " WHERE " + conditions.join(" AND ");
      }

      const stmt = this.db.prepare(query);
      const results = stmt.all(...params) as ServiceRow[];

      return results.map(toServiceMetadata);
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  // Discovery Cache Methods
  async saveDiscoveryCache(cache: DiscoveryCache): Promise<void> {
    try {
      const stmt = this.db.prepare(`
        INSERT OR REPLACE INTO discovery_cache (
          id, query, results, timestamp, expiresAt
        ) VALUES (?, ?, ?, ?, ?)
      `);

      stmt.run(
        cache.id,
        cache.query,
        cache.results,
        cache.timestamp,
        cache.expiresAt,
      );
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  async getDiscoveryCache(query: string): Promise<DiscoveryCache | null> {
    try {
      const stmt = this.db.prepare(`
        SELECT * FROM discovery_cache
        WHERE query = ? AND expiresAt > strftime('%s', 'now')
        ORDER BY timestamp DESC LIMIT 1
      `);

      return stmt.get(query) as DiscoveryCache | null;
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  async clearExpiredCache(): Promise<void> {
    try {
      const stmt = this.db.prepare(
        "DELETE FROM discovery_cache WHERE expiresAt <= strftime('%s', 'now')",
      );
      stmt.run();
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  async vacuum(): Promise<void> {
    try {
      this.db.exec("VACUUM");
    } catch (error) {
      errorHandler.handleError(error as Error);
      throw error;
    }
  }

  close(): void {
    if (this.db) {
      this.db.close();
    }
  }

  /**
   * Finds services based on the provided conditions.
   * @param conditions The conditions to filter services.
   * @returns A promise that resolves to an array of services.
   */
  async findServices(
    conditions: Partial<ServiceMetadata>,
  ): Promise<ServiceMetadata[]> {
    const whereClause = Object.entries(conditions)
      .map(([key, value]) => `${key} = '${value}'`)
      .join(" AND ");
    const query = `SELECT * FROM services WHERE ${whereClause}`;
    const statement = this.db.prepare(query);
    const services = statement.all() as ServiceRow[];
    return services.map(toServiceMetadata);
  }
}

export default DatabaseManager.getInstance();
