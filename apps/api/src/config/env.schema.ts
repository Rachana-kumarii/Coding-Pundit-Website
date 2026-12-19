import { z } from 'zod';

export const MIN_SESSION_SECRET_LENGTH = 32;

const DEFAULT_WEB_APP_URL = 'http://localhost:3000';

export const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().positive().default(4000),
    HOST: z.string().default('0.0.0.0'),
    LOG_LEVEL: z
      .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
      .default('info'),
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
    BREVO_API_KEY: z.preprocess(
      (value) => (value === '' ? undefined : value),
      z.string().min(1).optional(),
    ),
    EMAIL_FROM_NAME: z.string().min(1).default('Coding Pundit'),
    EMAIL_FROM_ADDRESS: z.preprocess(
      (value) => (value === '' ? undefined : value),
      z.email().optional(),
    ),
    WEB_APP_URL: z.preprocess(
      (value) => (value === '' ? undefined : value),
      z.string().url().default(DEFAULT_WEB_APP_URL),
    ),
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
  })
  .superRefine((values, context) => {
    if (!values.BREVO_API_KEY) return;

    if (!values.EMAIL_FROM_ADDRESS) {
      context.addIssue({
        code: 'custom',
        path: ['EMAIL_FROM_ADDRESS'],
        message: 'Required when BREVO_API_KEY is set',
      });
    }

    if (values.NODE_ENV === 'production' && values.WEB_APP_URL === DEFAULT_WEB_APP_URL) {
      context.addIssue({
        code: 'custom',
        path: ['WEB_APP_URL'],
        message: 'Set the live website URL, or reset links will point to localhost',
      });
    }
  });
