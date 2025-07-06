import { ErrorCode, InspectorError, NetworkError, TypeGenerationError } from '../utils/errors';

describe('Error Classes', () => {
  describe('InspectorError', () => {
    it('should create an error with the correct properties', () => {
      const error = new InspectorError('ERR_NETWORK' as ErrorCode, 'Test error');
      expect(error.message).toBe('Test error');
      expect(error.code).toBe('ERR_NETWORK');
      expect(error.name).toBe('InspectorError');
    });
  });

  describe('NetworkError', () => {
    it('should create a network error with the correct properties', () => {
      const error = new NetworkError('Network test error', { status: 404, body: 'Not Found' });
      expect(error.message).toBe('Network test error');
      expect(error.code).toBe('ERR_NETWORK');
      expect(error.name).toBe('NetworkError');
      expect(error.details.status).toBe(404);
      expect(error.details.body).toBe('Not Found');
    });
  });

  describe('TypeGenerationError', () => {
    it('should create a type generation error with the correct properties', () => {
      const error = new TypeGenerationError('Type generation test error');
      expect(error.message).toBe('Type generation test error');
      expect(error.code).toBe('ERR_SCHEMA');
      expect(error.name).toBe('TypeGenerationError');
    });
  });
}); 