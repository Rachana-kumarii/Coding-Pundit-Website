import { z } from 'zod';

export const MIN_SESSION_SECRET_LENGTH = 32;

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  HOST: z.string().default('0.0.0.0'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  CODE_EXECUTION_PROVIDER: z.enum(['mock', 'judge0']).default('mock'),
  JUDGE0_BASE_URL: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.string().url().optional(),
  ),
  JUDGE0_API_KEY: z.string().optional(),
  JUDGE0_JAVA_LANGUAGE_ID: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.coerce.number().int().positive().optional(),
  ),
  CLOUDINARY_CLOUD_NAME: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.string().min(1).optional(),
  ),
  CLOUDINARY_API_KEY: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.string().min(1).optional(),
  ),
  CLOUDINARY_API_SECRET: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.string().min(1).optional(),
  ),
  BREVO_API_KEY: z.string().optional(),
  EMAIL_FROM_NAME: z.string().default('Coding Pundit'),
  EMAIL_FROM_ADDRESS: z.string().email().default('nitin.raghvan@gmail.com'),
  WEB_APP_URL: z.string().url().default('http://localhost:3000'),
  SESSION_SECRET: z
    .string()
    .min(
      MIN_SESSION_SECRET_LENGTH,
      `SESSION_SECRET must be at least ${MIN_SESSION_SECRET_LENGTH} characters`,
    ),
  CORS_ORIGINS: z
    .string()
    .default('http://localhost:3000,http://localhost:3001')
    .transform((value) => value.split(',').map((origin) => origin.trim())),
});
