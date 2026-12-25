process.env.NODE_ENV = 'test';
process.env.LOG_LEVEL ??= 'silent';
process.env.DATABASE_URL ??=
  'postgresql://pundit:pundit@localhost:5432/coding_pundit_test?schema=public';
process.env.SESSION_SECRET ??= 'test-session-secret-at-least-32-characters-long';
process.env.BREVO_API_KEY = '';
