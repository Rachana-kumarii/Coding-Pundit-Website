export const SUPPORTED_LANGUAGES = ['java'] as const;

export const EXECUTION_MODES = ['run', 'test', 'submit'] as const;

export const EXECUTION_STATUSES = [
  'queued',
  'processing',
  'accepted',
  'wrong_answer',
  'time_limit_exceeded',
  'memory_limit_exceeded',
  'compilation_error',
  'runtime_error',
  'internal_error',
] as const;

export const MAX_SOURCE_CODE_LENGTH = 50_000;
export const MAX_STDIN_LENGTH = 10_000;
export const DEFAULT_TIME_LIMIT_MS = 2_000;
export const DEFAULT_MEMORY_LIMIT_KB = 128_000;
