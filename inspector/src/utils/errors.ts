export class InspectorError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode?: number,
    public details?: unknown
  ) {
    super(message);
    this.name = 'InspectorError';
  }
}

export class ConfigError extends InspectorError {
  constructor(message: string, details?: unknown) {
    super(message, 'CONFIG_ERROR', undefined, details);
    this.name = 'ConfigError';
  }
}

export class NetworkError extends InspectorError {
  constructor(message: string, statusCode: number, details?: unknown) {
    super(message, 'NETWORK_ERROR', statusCode, details);
    this.name = 'NetworkError';
  }
}

export class ValidationError extends InspectorError {
  constructor(message: string, details?: unknown) {
    super(message, 'VALIDATION_ERROR', undefined, details);
    this.name = 'ValidationError';
  }
}

export class TypeGenerationError extends InspectorError {
  constructor(message: string, details?: unknown) {
    super(message, 'TYPE_GENERATION_ERROR', undefined, details);
    this.name = 'TypeGenerationError';
  }
}

export function isInspectorError(error: unknown): error is InspectorError {
  return error instanceof InspectorError;
}

export function handleError(error: unknown): never {
  if (isInspectorError(error)) {
    throw error;
  }

  if (error instanceof Error) {
    throw new InspectorError(error.message, 'UNKNOWN_ERROR', undefined, error);
  }

  throw new InspectorError('An unknown error occurred', 'UNKNOWN_ERROR', undefined, error);
} 