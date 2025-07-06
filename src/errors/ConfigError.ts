import {BaseError} from "./BaseError";

export class ConfigError extends BaseError {
  constructor(message: string) {
    super(message);
    this.name = "ConfigError";
  }
}

export class ConfigNotFoundError extends ConfigError {
  constructor(message: string) {
    super(message);
    this.name = "ConfigNotFoundError";
  }
}
