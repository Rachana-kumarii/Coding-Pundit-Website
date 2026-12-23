import type { CreateRoleDto, UpdateRoleDto } from '@pundit/contracts';

import {
  ConflictError,
  DATABASE_ERROR_CODES,
  ForbiddenError,
  hasErrorCode,
  NotFoundError,
} from '@/lib/errors';
import { createAuditLog } from '@/modules/audit/services/audit.service';

import {
  createRoleRecord,
  createUserRoleAssignments,
  deleteRolePermissions,
  deleteRoleRecord,
  deleteUserRoleAssignments,
  findAllRoles,
  findRoleById,
  findRoleBySlug,
  findRoleForDeletion,
  findRolesByIds,
  findUserForRoleAssignment,
  findUserRoleAssignments,
  lockRoles,
  lockUserForRoleAssignment,
  updateRoleRecord,
  withRoleTransaction,
} from '../repositories/role.repository';

export async function listRoles() {
  return findAllRoles();
}

export async function createRole(input: CreateRoleDto, actorId: string, ipAddress?: string) {
  const existing = await findRoleBySlug(input.slug);

  if (existing) throw new ConflictError('Role slug already exists');

  try {
    return await withRoleTransaction(async (tx) => {
      const role = await createRoleRecord(
        {
          slug: input.slug,
          name: input.name,
          description: input.description,
          permissions: {
            create: [...new Set(input.permissions)].map((permission) => ({
              permission,
            })),
          },
        },
        tx,
      );

      await createAuditLog(
        {
          actorId,
          action: 'role.created',
          targetType: 'role',
          targetId: role.id,
          metadata: { slug: role.slug },
          ipAddress,
        },
        tx,
      );

      return role;
    });
  } catch (error) {
    if (hasErrorCode(error, DATABASE_ERROR_CODES.UNIQUE_VIOLATION)) {
      throw new ConflictError('Role slug already exists');
    }

    throw error;
  }
}

export async function updateRole(
  id: string,
  input: UpdateRoleDto,
  actorId: string,
  ipAddress?: string,
) {
  return withRoleTransaction(async (tx) => {
    await lockRoles([id], tx);

    const role = await findRoleById(id, tx);

    if (!role) throw new NotFoundError('Role');
    if (role.isSystem) {
      throw new ForbiddenError('System roles cannot be modified');
    }

    if (input.permissions !== undefined) {
      await deleteRolePermissions(id, tx);
    }

    const updatedRole = await updateRoleRecord(
      id,
      {
        name: input.name,
        description: input.description,
        ...(input.permissions !== undefined
          ? {
              permissions: {
                create: [...new Set(input.permissions)].map((permission) => ({
                  permission,
                })),
              },
            }
          : {}),
      },
      tx,
    );

    await createAuditLog(
      {
        actorId,
        action: 'role.updated',
        targetType: 'role',
        targetId: id,
        metadata: { changedFieldCount: Object.keys(input).length },
        ipAddress,
      },
      tx,
    );

    return updatedRole;
  });
}

export async function deleteRole(id: string, actorId: string, ipAddress?: string) {
  return withRoleTransaction(async (tx) => {
    await lockRoles([id], tx);

    const role = await findRoleForDeletion(id, tx);

    if (!role) throw new NotFoundError('Role');
    if (role.isSystem) {
      throw new ForbiddenError('System roles cannot be deleted');
    }
    if (role._count.users > 0) {
      throw new ConflictError('Remove this role from all users before deleting it');
    }

    await deleteRoleRecord(id, tx);

    await createAuditLog(
      {
        actorId,
        action: 'role.deleted',
        targetType: 'role',
        targetId: id,
        ipAddress,
      },
      tx,
    );
  });
}

export async function assignUserRoles(
  userId: string,
  roleIds: string[],
  assignedById: string,
  ipAddress?: string,
) {
  return withRoleTransaction(async (tx) => {
    await lockUserForRoleAssignment(userId, tx);

    const user = await findUserForRoleAssignment(userId, tx);
    if (!user) throw new NotFoundError('User');

    const uniqueRoleIds = [...new Set(roleIds)];
    await lockRoles(uniqueRoleIds, tx);

    const roles = await findRolesByIds(uniqueRoleIds, tx);

    if (roles.length !== uniqueRoleIds.length) {
      throw new NotFoundError('One or more roles');
    }

    await deleteUserRoleAssignments(userId, tx);

    if (uniqueRoleIds.length > 0) {
      await createUserRoleAssignments(userId, uniqueRoleIds, assignedById, tx);
    }

    const assignments = await findUserRoleAssignments(userId, tx);

    await createAuditLog(
      {
        actorId: assignedById,
        action: 'user.roles.replaced',
        targetType: 'user',
        targetId: userId,
        metadata: { roleCount: assignments.length },
        ipAddress,
      },
      tx,
    );

    return assignments;
  });
}
