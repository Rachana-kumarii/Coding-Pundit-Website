import { z } from 'zod';

import { currentUserSchema } from '../../users/schemas/user.schema';
import { studentDetailsFieldsSchema } from './student.schema';
import {
  INSTITUTE_EMAIL_DOMAIN,
  MAX_FULL_NAME_LENGTH,
  MAX_PASSWORD_LENGTH,
  MIN_FULL_NAME_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '../constants/auth.constants';

export {
  branchCodeSchema,
  rollNumberSchema,
  studentDetailsSchema,
  studyYearSchema,
} from './student.schema';

export const instituteEmailSchema = z
  .email()
  .refine((value) => value.toLowerCase().endsWith(`@${INSTITUTE_EMAIL_DOMAIN}`), {
    message: `Registration is open to @${INSTITUTE_EMAIL_DOMAIN} addresses only`,
  });

export const passwordSchema = z
  .string()
  .min(
    MIN_PASSWORD_LENGTH,
    `Use at least ${MIN_PASSWORD_LENGTH} characters — a short phrase works well`,
  )
  .max(MAX_PASSWORD_LENGTH);

export const registerSchema = z
  .object({
    email: instituteEmailSchema,
    password: passwordSchema,
    fullName: z.string().min(MIN_FULL_NAME_LENGTH).max(MAX_FULL_NAME_LENGTH),
  })
  .extend(studentDetailsFieldsSchema.shape)
  .refine((details) => details.rollNumber.startsWith(details.branch), {
    path: ['rollNumber'],
    message: 'This roll number belongs to a different branch',
  });

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export const forgotPasswordSchema = z.object({
  email: z.email(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: passwordSchema,
});

export const loginResponseSchema = z.object({ data: currentUserSchema });
