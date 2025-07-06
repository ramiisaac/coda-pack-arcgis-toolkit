import {BaseError} from "./BaseError";

export class ValidationError extends BaseError {
  constructor(
    message: string,
    public readonly field?: string,
    public readonly value?: unknown,
  ) {
    super(message);
  }
}

export class ValidationRequiredError extends ValidationError {
  constructor(message: string, field: string, value?: unknown) {
    super(message, field, value);
    this.name = "ValidationRequiredError";
  }
}

export class ValidationInvalidError extends ValidationError {
  constructor(message: string, field: string, value?: unknown) {
    super(message, field, value);
    this.name = "ValidationInvalidError";
  }
}

export class ValidationTooLongError extends ValidationError {
  constructor(message: string, field: string, value?: unknown) {
    super(message, field, value);
    this.name = "ValidationTooLongError";
  }
}

export class ValidationTooShortError extends ValidationError {
  constructor(message: string, field: string, value?: unknown) {
    super(message, field, value);
    this.name = "ValidationTooShortError";
  }
}

export class ValidationTooManyError extends ValidationError {
  constructor(message: string, field: string, value?: unknown) {
    super(message, field, value);
    this.name = "ValidationTooManyError";
  }
}

export class ValidationTooFewError extends ValidationError {
  constructor(message: string, field: string, value?: unknown) {
    super(message, field, value);
    this.name = "ValidationTooFewError";
  }
}

export class ValidationTooManyItemsError extends ValidationError {
  constructor(message: string, field: string, value?: unknown) {
    super(message, field, value);
    this.name = "ValidationTooManyItemsError";
  }
}
