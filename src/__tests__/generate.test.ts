import * as fs from 'fs/promises';
import { generateTypes } from '../commands/generate';

jest.mock('fs/promises');
const mockedFs = jest.mocked(fs);

describe('Generate Command', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should generate types successfully', async () => {
    mockedFs.writeFile.mockResolvedValue(void 0);

    const result = await generateTypes('https://test.com/graphql', { format: 'ts' });
    expect(result).toBeDefined();
    expect(mockedFs.writeFile).toHaveBeenCalled();
  });

  it('should handle generation errors', async () => {
    mockedFs.writeFile.mockRejectedValue(new Error('Write failed'));

    await expect(generateTypes('https://invalid.com', { format: 'ts' })).rejects.toThrow();
  });
}); 