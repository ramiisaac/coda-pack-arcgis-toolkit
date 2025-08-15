/* eslint-disable @typescript-eslint/no-explicit-any */
import {BaseError} from "./BaseError";

export class ApiError extends BaseError {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly details?: any,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export class ApiRequestError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 400, details);
    this.name = "ApiRequestError";
  }
}

export class ApiUnauthorizedError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 401, details);
    this.name = "ApiUnauthorizedError";
  }
}

export class ApiForbiddenError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 403, details);
    this.name = "ApiForbiddenError";
  }
}

export class ApiNotFoundError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 404, details);
    this.name = "ApiNotFoundError";
  }
}

export class ApiInternalServerError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 500, details);
    this.name = "ApiInternalServerError";
  }
}

export class ApiServiceUnavailableError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 503, details);
    this.name = "ApiServiceUnavailableError";
  }
}

export class ApiGatewayTimeoutError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 504, details);
    this.name = "ApiGatewayTimeoutError";
  }
}

export class ApiBadGatewayError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 502, details);
    this.name = "ApiBadGatewayError";
  }
}

export class ApiUnprocessableEntityError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 422, details);
    this.name = "ApiUnprocessableEntityError";
  }
}

export class ApiTooManyRequestsError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 429, details);
    this.name = "ApiTooManyRequestsError";
  }
}

export class ApiBadRequestError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 400, details);
    this.name = "ApiBadRequestError";
  }
}
