import { ERROR_CODES, type ErrorDetail } from '@pundit/contracts';

import { AppError } from './app.error';

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(404, ERROR_CODES.NOT_FOUND, `${resource} not found`);
  }
}

export class UnauthenticatedError extends AppError {
  constructor(message = 'You need to sign in to do that') {
    super(401, ERROR_CODES.UNAUTHENTICATED, message);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'You do not have permission to do that') {
    super(403, ERROR_CODES.FORBIDDEN, message);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(409, ERROR_CODES.CONFLICT, message);
  }
}

export class ValidationError extends AppError {
  constructor(details: ErrorDetail[]) {
    super(422, ERROR_CODES.VALIDATION_ERROR, 'Some fields need attention', details);
  }
}

export class ServiceUnavailableError extends AppError {
  constructor(message: string) {
    super(503, ERROR_CODES.SERVICE_UNAVAILABLE, message);
  }
}
