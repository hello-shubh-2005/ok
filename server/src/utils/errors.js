// Base Error
export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

// 400
export class ValidationError extends AppError {
  constructor(message = "Validation Error") {
    super(message, 400);
  }
}

// 401 (दोन्ही नाव support)
export class AuthenticationError extends AppError {
  constructor(message = "Authentication Failed") {
    super(message, 401);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized Access") {
    super(message, 401);
  }
}

// 403 (दोन्ही नाव support)
export class AuthorizationError extends AppError {
  constructor(message = "Access Forbidden") {
    super(message, 403);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Access Forbidden") {
    super(message, 403);
  }
}

// 404
export class NotFoundError extends AppError {
  constructor(message = "Resource Not Found") {
    super(message, 404);
  }
}

// 409
export class ConflictError extends AppError {
  constructor(message = "Conflict Error") {
    super(message, 409);
  }
}

// 500
export class ServerError extends AppError {
  constructor(message = "Internal Server Error") {
    super(message, 500);
  }
}