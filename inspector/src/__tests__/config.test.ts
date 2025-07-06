import configManager from '../utils/config';

describe('ConfigManager', () => {
  beforeEach(() => {
    // Reset any state before each test
  });

  it('should be a singleton', () => {
    const instance1 = configManager;
    const instance2 = configManager;
    expect(instance1).toBe(instance2);
  });

  it('should initialize with default values', () => {
    expect(configManager).toBeDefined();
  });
}); 