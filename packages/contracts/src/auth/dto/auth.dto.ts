import type { z } from 'zod';

import type {
  branchCodeSchema,
  forgotPasswordSchema,
  loginResponseSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  studentDetailsSchema,
  studyYearSchema,
} from '../schemas/auth.schema';

export type RegisterDto = z.infer<typeof registerSchema>;
export type LoginDto = z.infer<typeof loginSchema>;
export type LoginResponse = z.infer<typeof loginResponseSchema>;
export type StudentDetailsDto = z.infer<typeof studentDetailsSchema>;
export type BranchCode = z.infer<typeof branchCodeSchema>;
export type StudyYear = z.infer<typeof studyYearSchema>;

export type ForgotPasswordDto = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordDto = z.infer<typeof resetPasswordSchema>;
