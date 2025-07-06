// ../src/errors/AuthError.ts
import {BaseError} from "./BaseError";

// Auth Errors

export class AuthError extends BaseError {
  constructor(message: string) {
    super(message);
    this.name = "AuthError";
  }
}

export class AuthUnauthorizedError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthUnauthorizedError";
  }
}

export class AuthForbiddenError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthForbiddenError";
  }
}

export class AuthInvalidCredentialsError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthInvalidCredentialsError";
  }
}

export class AuthTokenExpiredError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthTokenExpiredError";
  }
}

export class AuthTokenInvalidError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthTokenInvalidError";
  }
}

export class AuthTokenMissingError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthTokenMissingError";
  }
}

export class AuthTokenRevokedError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthTokenRevokedError";
  }
}

export class AuthTokenNotBeforeError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthTokenNotBeforeError";
  }
}

export class AuthTokenSignatureError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthTokenSignatureError";
  }
}

export class AuthTokenIssuerError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthTokenIssuerError";
  }
}

export class AuthTokenAudienceError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthTokenAudienceError";
  }
}

export class AuthTokenSubjectError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthTokenSubjectError";
  }
}

export class AuthTokenJwtIdError extends AuthError {
  constructor(message: string) {
    super(message);
    this.name = "AuthTokenJwtIdError";
  }
}
