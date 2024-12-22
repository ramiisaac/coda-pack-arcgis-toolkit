export class BaseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
    // @ts-expect-error - captureStackTrace is not a function on Error
    Error.captureStackTrace(this, this.constructor);
  }
}
