import { join } from 'path';
import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';

// Error codes and messages
export const ErrorCodes = {
  NETWORK: 'ERR_NETWORK',
  AUTH: 'ERR_AUTH',
  VALIDATION: 'ERR_VALIDATION',
  CONFIG: 'ERR_CONFIG',
  SCHEMA: 'ERR_SCHEMA',
  UNKNOWN: 'ERR_UNKNOWN'
} as const;

export type ErrorCode = typeof ErrorCodes[keyof typeof ErrorCodes];

// Custom error class
export class InspectorError extends Error {
  constructor(
    public code: ErrorCode,
    message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'InspectorError';
    Error.captureStackTrace(this, this.constructor);
  }
}

// Error types
export class NetworkError extends InspectorError {
  constructor(message: string, details?: unknown) {
    super(ErrorCodes.NETWORK, message, details);
    this.name = 'NetworkError';
  }
}

export class AuthError extends InspectorError {
  constructor(message: string, details?: unknown) {
    super(ErrorCodes.AUTH, message, details);
    this.name = 'AuthError';
  }
}

export class ValidationError extends InspectorError {
  constructor(message: string, details?: unknown) {
    super(ErrorCodes.VALIDATION, message, details);
    this.name = 'ValidationError';
  }
}

export class ConfigError extends InspectorError {
  constructor(message: string, details?: unknown) {
    super(ErrorCodes.CONFIG, message, details);
    this.name = 'ConfigError';
  }
}

export class SchemaError extends InspectorError {
  constructor(message: string, details?: unknown) {
    super(ErrorCodes.SCHEMA, message, details);
    this.name = 'SchemaError';
  }
}

export class TypeGenerationError extends InspectorError {
  constructor(message: string, details?: unknown) {
    super(ErrorCodes.SCHEMA, message, details);
    this.name = 'TypeGenerationError';
  }
}

// Logger configuration
const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

const logger = winston.createLogger({
  level: 'info',
  format: logFormat,
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    new DailyRotateFile({
      filename: join('logs', 'error-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d',
      level: 'error'
    }),
    new DailyRotateFile({
      filename: join('logs', 'combined-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d'
    })
  ]
});

// Error handler class
class ErrorHandler {
  private static instance: ErrorHandler;

  private constructor() {}

  static getInstance(): ErrorHandler {
    if (!this.instance) {
      this.instance = new ErrorHandler();
    }
    return this.instance;
  }

  handleError(error: Error | InspectorError): void {
    if (error instanceof InspectorError) {
      logger.error({
        code: error.code,
        message: error.message,
        details: error.details,
        stack: error.stack
      });
    } else {
      logger.error({
        code: ErrorCodes.UNKNOWN,
        message: error.message,
        stack: error.stack
      });
    }
  }

  logInfo(message: string, meta?: unknown): void {
    logger.info(message, meta);
  }

  logWarning(message: string, meta?: unknown): void {
    logger.warn(message, meta);
  }

  logDebug(message: string, meta?: unknown): void {
    logger.debug(message, meta);
  }
}

// Create and export the singleton instance
export const errorHandler = ErrorHandler.getInstance();

// Export the class for type information
export { ErrorHandler };
