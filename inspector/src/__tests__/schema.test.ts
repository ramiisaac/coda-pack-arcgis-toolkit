import { jest } from '@jest/globals';
import { writeFileSync } from 'fs';
import { compile } from 'json-schema-to-typescript';
import SchemaInference from '../utils/schema';

// Mock fs and path
jest.mock('fs', () => ({
  writeFileSync: jest.fn(),
}));

jest.mock('path', () => ({
  join: jest.fn((...args) => args.join('/')),
}));

// Mock json-schema-to-typescript
jest.mock('json-schema-to-typescript', () => ({
  compile: jest.fn().mockImplementation(async () => 'interface Test { prop: string; }'),
}));

const mockedCompile = compile as jest.MockedFunction<typeof compile>;

describe('SchemaInference', () => {
  let schemaInference: SchemaInference;

  beforeEach(() => {
    jest.clearAllMocks();
    SchemaInference.clearInstance();
    schemaInference = SchemaInference.getInstance();
  });

  describe('inferSchema', () => {
    it('should infer schema from simple data', async () => {
      const data = {
        name: 'Test',
        age: 25,
        active: true,
      };

      const schema = await schemaInference.inferSchema(data);
      expect(schema).toEqual({
        $schema: 'http://json-schema.org/draft-07/schema#',
        title: 'Root',
        type: 'object',
        properties: {
          name: {
            $schema: 'http://json-schema.org/draft-07/schema#',
            title: 'RootName',
            type: 'string',
          },
          age: {
            $schema: 'http://json-schema.org/draft-07/schema#',
            title: 'RootAge',
            type: 'number',
          },
          active: {
            $schema: 'http://json-schema.org/draft-07/schema#',
            title: 'RootActive',
            type: 'boolean',
          },
        },
        required: ['name', 'age', 'active'],
      });
    });

    it('should infer schema from array data', async () => {
      const data = [
        { id: 1, name: 'Test 1' },
        { id: 2, name: 'Test 2' },
      ];

      const schema = await schemaInference.inferSchema(data);
      expect(schema).toEqual({
        $schema: 'http://json-schema.org/draft-07/schema#',
        title: 'Root',
        type: 'array',
        items: {
          $schema: 'http://json-schema.org/draft-07/schema#',
          title: 'RootItem',
          type: 'object',
          properties: {
            id: {
              $schema: 'http://json-schema.org/draft-07/schema#',
              title: 'RootItemId',
              type: 'number',
            },
            name: {
              $schema: 'http://json-schema.org/draft-07/schema#',
              title: 'RootItemName',
              type: 'string',
            },
          },
          required: ['id', 'name'],
        },
      });
    });

    it('should handle null values', async () => {
      const data = {
        name: 'Test',
        description: null,
      };

      const schema = await schemaInference.inferSchema(data);
      expect(schema).toEqual({
        $schema: 'http://json-schema.org/draft-07/schema#',
        title: 'Root',
        type: 'object',
        properties: {
          name: {
            $schema: 'http://json-schema.org/draft-07/schema#',
            title: 'RootName',
            type: 'string',
          },
          description: {
            $schema: 'http://json-schema.org/draft-07/schema#',
            title: 'RootDescription',
            type: 'null',
          },
        },
        required: ['name', 'description'],
      });
    });

    it('should handle Date objects', async () => {
      const data = {
        name: 'Test',
        created: new Date('2023-01-01'),
      };

      const schema = await schemaInference.inferSchema(data);
      expect(schema).toEqual({
        $schema: 'http://json-schema.org/draft-07/schema#',
        title: 'Root',
        type: 'object',
        properties: {
          name: {
            $schema: 'http://json-schema.org/draft-07/schema#',
            title: 'RootName',
            type: 'string',
          },
          created: {
            $schema: 'http://json-schema.org/draft-07/schema#',
            title: 'RootCreated',
            type: 'string',
          },
        },
        required: ['name', 'created'],
      });
    });

    it('should write TypeScript output when specified', async () => {
      const data = {
        name: 'Test',
        age: 25,
      };

      const options = {
        outputPath: 'output',
        typeName: 'TestType',
        format: 'typescript' as const,
      };

      await schemaInference.inferSchema(data, options);

      expect(mockedCompile).toHaveBeenCalled();
      expect(writeFileSync).toHaveBeenCalledWith(
        'output/TestType.ts',
        expect.stringContaining('interface Test'),
      );
    });

    it('should write JSON output when specified', async () => {
      const data = {
        name: 'Test',
        age: 25,
      };

      const options = {
        outputPath: 'output',
        typeName: 'TestType',
        format: 'json' as const,
      };

      const schema = await schemaInference.inferSchema(data, options);

      expect(writeFileSync).toHaveBeenCalledWith(
        'output/TestType.json',
        JSON.stringify(schema, null, 2),
      );
    });
  });

  describe('validateAgainstSchema', () => {
    it('should validate data against schema', async () => {
      const data = {
        name: 'Test',
        age: 25,
      };

      const schema = await schemaInference.inferSchema(data);
      
      // Valid data
      const validData = { name: 'Test', age: 25 };
      expect(schemaInference.validateAgainstSchema(validData, schema)).toBe(true);

      // Invalid data (wrong type)
      const wrongTypeData = { name: 'Test', age: '25' };
      expect(schemaInference.validateAgainstSchema(wrongTypeData, schema)).toBe(false);

      // Invalid data (missing required field)
      const missingFieldData = { name: 'Test' };
      expect(schemaInference.validateAgainstSchema(missingFieldData, schema)).toBe(false);
    });
  });
}); 