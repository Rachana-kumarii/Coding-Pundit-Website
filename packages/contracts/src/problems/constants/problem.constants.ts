export const PROBLEM_DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD'] as const;

export const PROBLEM_STATUSES = ['DRAFT', 'PUBLISHED', 'ARCHIVED'] as const;

export const RESERVED_PROBLEM_SLUGS = ['admin', 'topics', 'difficulty-counts'];

export const MAX_PROBLEM_TITLE_LENGTH = 150;
export const MAX_PROBLEM_SLUG_LENGTH = 180;
export const MAX_PROBLEM_DESCRIPTION_LENGTH = 50_000;
export const MAX_PROBLEM_CONSTRAINTS_LENGTH = 10_000;
export const MAX_PROBLEM_EXAMPLES = 20;
export const MAX_PROBLEM_TEST_CASES = 100;
export const MAX_PROBLEM_TAGS = 10;
export const MAX_PROBLEM_TAG_LENGTH = 40;

export const MAX_BULK_PROBLEMS = 100;
export const MAX_BULK_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024;

export const DEFAULT_PROBLEM_TIME_LIMIT_MS = 2_000;
export const DEFAULT_PROBLEM_MEMORY_LIMIT_KB = 128_000;
