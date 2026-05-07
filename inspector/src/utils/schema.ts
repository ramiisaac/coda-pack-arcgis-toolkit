import { writeFileSync } from 'fs';
import { compile, JSONSchema } from 'json-schema-to-typescript';
import { Schema, validate } from 'jsonschema';
import { join } from 'path';

export interface SchemaOptions {
  outputPath?: string;
  typeName?: string;
  includeExamples?: boolean;
  format?: 'json' | 'typescript';
}

export default class SchemaInference {
  private static instance: SchemaInference | undefined;
  private schemas: Map<string, Schema> = new Map();

  private constructor() {}

  static getInstance(): SchemaInference {
    if (!this.instance) {
      this.instance = new SchemaInference();
    }
    return this.instance;
  }

  /**
   * Clears the singleton instance.
   */
  static clearInstance(): void {
    SchemaInference.instance = undefined;
  }

  async inferSchema(data: unknown, options: SchemaOptions = {}): Promise<Schema> {
    this.schemas.clear();
    const schema = this.generateSchema(data, options.typeName || 'Root');
    
    if (options.outputPath) {
      if (options.format === 'typescript') {
        const ts = await compile(schema as JSONSchema, options.typeName || 'Root', {
          bannerComment: '',
          style: { singleQuote: true }
        });
        writeFileSync(join(options.outputPath, `${options.typeName || 'schema'}.ts`), ts);
      } else {
        writeFileSync(
          join(options.outputPath, `${options.typeName || 'schema'}.json`),
          JSON.stringify(schema, null, 2)
        );
      }
    }

    return schema;
  }

  private generateSchema(data: unknown, typeName: string): Schema {
    if (this.schemas.has(typeName)) {
      return this.schemas.get(typeName)!;
    }

    const schema: Schema = {
      $schema: 'http://json-schema.org/draft-07/schema#',
      title: typeName,
      type: this.getType(data)
    };

    if (Array.isArray(data)) {
      if (data.length > 0) {
        schema.items = this.generateSchema(data[0], `${typeName}Item`);
      }
    } else if (typeof data === 'object' && data !== null && !(data instanceof Date)) {
      schema.properties = {};
      schema.required = [];

      for (const [key, value] of Object.entries(data)) {
        if (value !== undefined) {
          schema.properties[key] = this.generateSchema(value, `${typeName}${this.capitalize(key)}`);
          schema.required.push(key);
        }
      }
    }

    this.schemas.set(typeName, schema);
    return schema;
  }

  private getType(value: unknown): string {
    if (Array.isArray(value)) return 'array';
    if (value === null) return 'null';
    if (value instanceof Date) return 'string';
    return typeof value;
  }

  private capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  validateAgainstSchema(data: unknown, schema: Schema): boolean {
    const result = validate(data, schema);
    return result.valid;
  }
} 