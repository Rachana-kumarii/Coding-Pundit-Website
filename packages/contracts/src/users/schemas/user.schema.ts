import { paginationQuerySchema } from '../../common/schemas/pagination.schema';
import { webUrlSchema } from '../../common/schemas/web-url.schema';
import { z } from 'zod';

import {
  branchCodeSchema,
  fullNameSchema,
  rollNumberSchema,
  studyYearSchema,
} from '../../auth/schemas/student.schema';
import { permissionSchema, roleSchema } from '../../roles/schemas/role.schema';
import { ACCOUNT_STATUS } from '../constants/account-status.constants';

export const accountStatusSchema = z.enum(ACCOUNT_STATUS);

export const currentUserSchema = z.object({
  id: z.uuid(),
  email: z.email(),
  fullName: z.string(),
  avatarUrl: z.url().nullable(),
  rollNumber: rollNumberSchema.nullable(),
  branch: branchCodeSchema.nullable(),
  year: studyYearSchema.nullable(),
  status: accountStatusSchema,
  isSuperAdmin: z.boolean(),
  roles: z.array(roleSchema),
  permissions: z.array(permissionSchema),
});

export const publicMemberSchema = z.object({
  id: z.uuid(),
  fullName: z.string(),
  avatarUrl: z.url().nullable(),
  title: z.string().nullable(),
});

export const managedUserSchema = z.object({
  id: z.uuid(),
  email: z.email(),
  fullName: z.string(),
  avatarUrl: z.url().nullable(),
  rollNumber: rollNumberSchema.nullable(),
  branch: branchCodeSchema.nullable(),
  year: studyYearSchema.nullable(),
  status: accountStatusSchema,
  isSuperAdmin: z.boolean(),
  roles: z.array(roleSchema),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export const userListQuerySchema = paginationQuerySchema.extend({
  search: z.string().trim().min(1).max(100).optional(),
  status: accountStatusSchema.optional(),
});

export const updateUserSchema = z
  .object({
    fullName: fullNameSchema.optional(),
    avatarUrl: webUrlSchema.nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const updateMyProfileSchema = z
  .object({
    fullName: fullNameSchema.optional(),
    avatarUrl: webUrlSchema.nullable().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const updateUserStatusSchema = z.object({
  status: accountStatusSchema,
});

export type UserListQuery = z.infer<typeof userListQuerySchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type UpdateMyProfileInput = z.infer<typeof updateMyProfileSchema>;
export type UpdateUserStatusInput = z.infer<typeof updateUserStatusSchema>;
