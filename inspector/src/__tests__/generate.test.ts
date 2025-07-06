import { jest } from '@jest/globals';
import * as fs from 'fs-extra';
import { generateTypes, TypeGenerationOptions } from '../commands/generate';
import { TypeGenerationError } from '../utils/errors';

// Mock fs-extra
jest.mock('fs-extra', () => ({
  copy: jest.fn(async () => {}),
  writeFile: jest.fn(async () => {}),
  readFile: jest.fn(async () => '{"test": "data"}'),
  ensureDir: jest.fn(async () => {})
}));

const mockedFs = fs as jest.Mocked<typeof fs>;

describe('generateTypes', () => {
  beforeEach(() => {
    mockedFs.copy.mockClear();
    mockedFs.writeFile.mockClear();
    mockedFs.readFile.mockClear();
    mockedFs.ensureDir.mockClear();
  });

  it('should generate types correctly', async () => {
    const options: TypeGenerationOptions = {
      output: './output',
      outputStyle: 'single',
      acronymStyle: 'original',
      indentationSpaces: 2,
      alphabetizeProperties: true,
      allPropertiesOptional: false,
      combineClasses: true,
      inferMaps: true,
      inferEnums: true,
      inferDateTimes: true,
      inferIntegerStrings: true,
      runtimeChecks: false,
      explicitTypes: false,
      preferUnions: false,
      preferTypes: false
    };
    const inputFile = './test.json';

    // Mock the compile function if necessary
    // Assuming generateTypes uses fs.writeFile which expects a Buffer
    mockedFs.writeFile.mockResolvedValue();

    await generateTypes(inputFile, options);

    expect(mockedFs.writeFile).toHaveBeenCalledWith(
      expect.any(String),
      Buffer.from(JSON.stringify({}), 'utf-8') // Convert string to Buffer
    );
  });

  it('should handle errors during type generation', async () => {
    mockedFs.writeFile.mockResolvedValue(undefined);
    
    mockedFs.readFile.mockRejectedValue(new Error('Test error'));
    const options: TypeGenerationOptions = {
      output: './output',
      outputStyle: 'single',
      acronymStyle: 'original',
      indentationSpaces: 2,
      alphabetizeProperties: true,
      allPropertiesOptional: false,
      combineClasses: true,
      inferMaps: true,
      inferEnums: true,
      inferDateTimes: true,
      inferIntegerStrings: true,
      runtimeChecks: false,
      explicitTypes: false,
      preferUnions: false,
      preferTypes: false
    };
    await expect(generateTypes('./test.json', options)).rejects.toThrow('Test error');
  });

  it('should throw an error if no types are generated', async () => {
    mockedFs.readFile.mockResolvedValue(Buffer.from('{}'));
    const options: TypeGenerationOptions = {
      output: './output',
      outputStyle: 'single',
      acronymStyle: 'original',
      indentationSpaces: 2,
      alphabetizeProperties: true,
      allPropertiesOptional: false,
      combineClasses: true,
      inferMaps: true,
      inferEnums: true,
      inferDateTimes: true,
      inferIntegerStrings: true,
      runtimeChecks: false,
      explicitTypes: false,
      preferUnions: false,
      preferTypes: false
    };
    await expect(generateTypes('./test.json', options)).rejects.toThrow(TypeGenerationError);
  });
}); 