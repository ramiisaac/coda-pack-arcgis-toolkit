export enum ErrorCodes {
  VALIDATION = 'VALIDATION',
  DISCOVERY = 'DISCOVERY',
  SCHEMA = 'SCHEMA',
  DATABASE = 'DATABASE',
  CONFIG = 'CONFIG',
  AUTH = 'AUTH',
  HTTP = 'HTTP',
  UNKNOWN = 'UNKNOWN'
}

export class InspectorError extends Error {
  constructor(
    public readonly code: ErrorCodes,
    message: string,
    public readonly originalError?: Error
  ) {
    super(message);
    this.name = 'InspectorError';
    Object.setPrototypeOf(this, InspectorError.prototype);
  }

  public toJSON() {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      originalError: this.originalError ? {
        name: this.originalError.name,
        message: this.originalError.message,
        stack: this.originalError.stack
      } : undefined
    };
  }
}

export class ErrorHandler {
  private static instance: ErrorHandler;

  private constructor() {}

  public static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }

  public handleError(error: InspectorError): void {
    console.error(`[${error.code}] ${error.message}`);
    if (error.originalError) {
      console.error('Original error:', error.originalError);
    }
  }

  public handleValidationError(message: string, originalError?: Error): void {
    this.handleError(new InspectorError(ErrorCodes.VALIDATION, message, originalError));
  }

  public handleDiscoveryError(message: string, originalError?: Error): void {
    this.handleError(new InspectorError(ErrorCodes.DISCOVERY, message, originalError));
  }

  public handleSchemaError(message: string, originalError?: Error): void {
    this.handleError(new InspectorError(ErrorCodes.SCHEMA, message, originalError));
  }

  public handleDatabaseError(message: string, originalError?: Error): void {
    this.handleError(new InspectorError(ErrorCodes.DATABASE, message, originalError));
  }

  public handleConfigError(message: string, originalError?: Error): void {
    this.handleError(new InspectorError(ErrorCodes.CONFIG, message, originalError));
  }

  public handleAuthError(message: string, originalError?: Error): void {
    this.handleError(new InspectorError(ErrorCodes.AUTH, message, originalError));
  }

  public handleHttpError(message: string, originalError?: Error): void {
    this.handleError(new InspectorError(ErrorCodes.HTTP, message, originalError));
  }

  public handleUnknownError(message: string, originalError?: Error): void {
    this.handleError(new InspectorError(ErrorCodes.UNKNOWN, message, originalError));
  }
}

export const errorHandler = ErrorHandler.getInstance(); 