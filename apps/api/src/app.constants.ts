export const RATE_LIMIT_MAX = 100;

export const RATE_LIMIT_WINDOW = '1 minute';

export const REDACTED_LOG_PATHS = [
  'req.headers.authorization',
  'req.headers.cookie',
  'req.body.password',
];
