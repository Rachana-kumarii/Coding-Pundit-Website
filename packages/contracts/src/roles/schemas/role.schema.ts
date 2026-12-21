import { z } from 'zod';

import { PERMISSIONS } from '../constants/permission.constants';

export const ROLE_SLUG_PATTERN = /^[a-z][a-z0-9-]*$/;

export const permissionSchema = z.enum(PERMISSIONS);

export const roleSchema = z.object({
  id: z.uuid(),
  slug: z.string().regex(ROLE_SLUG_PATTERN),
  name: z.string().min(2).max(64),
  description: z.string().max(280).nullable(),
  permissions: z.array(permissionSchema),
  isSystem: z.boolean(),
});

const roleFieldsSchema = z.object({
  name: z.string().trim().min(2).max(64),
  description: z.string().max(280).optional(),
  permissions: z.array(permissionSchema),
});

export const createRoleSchema = roleFieldsSchema.extend({
  slug: z.string().regex(ROLE_SLUG_PATTERN).max(48),
  permissions: roleFieldsSchema.shape.permissions.default([]),
});

export const updateRoleSchema = roleFieldsSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const assignRolesSchema = z.object({
  roleIds: z.array(z.uuid()),
});
