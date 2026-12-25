import { ERROR_CODES, type ErrorCode } from '@pundit/contracts';

import { DATABASE_ERROR_CODES } from '@/lib/errors';
import { HTTP_STATUS } from '@/lib/http';

interface ErrorReply {
  statusCode: number;
  code: ErrorCode;
  message: string;
}

export const DATABASE_ERROR_REPLIES: Record<string, ErrorReply> = {
  [DATABASE_ERROR_CODES.UNIQUE_VIOLATION]: {
    statusCode: HTTP_STATUS.CONFLICT,
    code: ERROR_CODES.CONFLICT,
    message: 'This already exists',
  },
  [DATABASE_ERROR_CODES.FOREIGN_KEY_VIOLATION]: {
    statusCode: HTTP_STATUS.CONFLICT,
    code: ERROR_CODES.CONFLICT,
    message: 'This is linked to something else, or that item was just removed',
  },
  [DATABASE_ERROR_CODES.RECORD_NOT_FOUND]: {
    statusCode: HTTP_STATUS.NOT_FOUND,
    code: ERROR_CODES.NOT_FOUND,
    message: 'This no longer exists',
  },
};

export const REQUEST_ERROR_MESSAGES: Record<number, string> = {
  [HTTP_STATUS.PAYLOAD_TOO_LARGE]: 'That is too large to send',
  [HTTP_STATUS.UNSUPPORTED_MEDIA_TYPE]: 'Please send the data as JSON',
};

export const DEFAULT_REQUEST_ERROR_MESSAGE = 'We could not read that request';
