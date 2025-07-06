import { jest } from '@jest/globals';
import ora from 'ora';
import { ProgressTracker } from '../utils/progress';

// Mock ora
jest.mock('ora', () => {
  const mockSpinner = {
    start: jest.fn().mockReturnThis(),
    succeed: jest.fn().mockReturnThis(),
    fail: jest.fn().mockReturnThis(),
    stop: jest.fn().mockReturnThis(),
    text: ''
  };

  return jest.fn(() => mockSpinner);
});

describe('ProgressTracker', () => {
  let progressTracker: ProgressTracker;
  let mockSpinner: ReturnType<typeof ora>;

  beforeEach(() => {
    jest.clearAllMocks();
    progressTracker = new ProgressTracker();
    mockSpinner = ora();
  });

  it('should initialize with default values', () => {
    const stats = progressTracker.getFinalStats();
    expect(stats.total).toBe(0);
    expect(stats.completed).toBe(0);
    expect(stats.failed).toBe(0);
  });

  it('should increment total count', () => {
    progressTracker.incrementTotal();
    const stats = progressTracker.getFinalStats();
    expect(stats.total).toBe(1);
  });

  it('should increment completed count', () => {
    progressTracker.incrementCompleted();
    const stats = progressTracker.getFinalStats();
    expect(stats.completed).toBe(1);
  });

  it('should increment failed count', () => {
    progressTracker.incrementFailed();
    const stats = progressTracker.getFinalStats();
    expect(stats.failed).toBe(1);
  });

  it('should update service stats', () => {
    progressTracker.updateServiceStats(1, 2, 3);
    const stats = progressTracker.getFinalStats();
    expect(stats.services).toBe(1);
    expect(stats.folders).toBe(2);
    expect(stats.layers).toBe(3);
  });

  it('should start the spinner', () => {
    progressTracker.start('Test start');
    expect(mockSpinner.start).toHaveBeenCalledWith('Test start');
  });

  it('should succeed the spinner', () => {
    progressTracker.succeed('Test success');
    expect(mockSpinner.succeed).toHaveBeenCalledWith('Test success');
  });

  it('should fail the spinner', () => {
    progressTracker.fail('Test fail');
    expect(mockSpinner.fail).toHaveBeenCalledWith('Test fail');
  });

  it('should stop the spinner', () => {
    progressTracker.stop();
    expect(mockSpinner.stop).toHaveBeenCalled();
  });

  it('should get final stats', () => {
    progressTracker.incrementTotal();
    progressTracker.incrementCompleted();
    progressTracker.updateServiceStats(1, 2, 3);

    const stats = progressTracker.getFinalStats();
    expect(stats.total).toBe(1);
    expect(stats.completed).toBe(1);
    expect(stats.failed).toBe(0);
    expect(stats.services).toBe(1);
    expect(stats.folders).toBe(2);
    expect(stats.layers).toBe(3);
  });

  it('should track elapsed time', () => {
    jest.useFakeTimers();
    progressTracker.start('Test');
    jest.advanceTimersByTime(1000);
    expect(progressTracker.elapsedTime).toBeGreaterThanOrEqual(1000);
    jest.useRealTimers();
  });
}); 