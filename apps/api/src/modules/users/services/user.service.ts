import type {
  AccountStatus,
  ManagedUser,
  Permission,
  StudyYear,
  UpdateUserInput,
  UpdateMyProfileInput,
} from '@pundit/contracts';

import { NotFoundError, ForbiddenError } from '@/lib/errors';
import { createAuditLog } from '@/modules/audit/services/audit.service';

import {
  findUsers,
  countActiveSuperAdmins,
  findUserById,
  lockUserAndSuperAdmins,
  updateUserById,
  updateUserStatusById,
  withUserTransaction,
} from '../repositories/user.repository';

function toManagedUser(user: NonNullable<Awaited<ReturnType<typeof findUserById>>>): ManagedUser {
  const roles = user.roles.map(({ role }) => ({
    id: role.id,
    slug: role.slug,
    name: role.name,
    description: role.description,
    isSystem: role.isSystem,
    permissions: role.permissions.map(({ permission }) => permission as Permission),
  }));

  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    avatarUrl: user.avatarUrl,
    rollNumber: user.rollNumber,
    branch: user.branch,
    year: user.year === null ? null : (String(user.year) as StudyYear),
    status: user.status,
    isSuperAdmin: user.isSuperAdmin,
    roles,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

interface ListUsersInput {
  page: number;
  limit: number;
  search?: string;
  status?: AccountStatus;
}

export async function listUsers(input: ListUsersInput) {
  const { users, total } = await findUsers(input);

  return {
    data: users.map(toManagedUser),
    total,
  };
}

export async function getUserById(id: string) {
  const user = await findUserById(id);

  if (!user) throw new NotFoundError('User');

  return toManagedUser(user);
}

export async function updateUser(
  id: string,
  input: UpdateUserInput,
  actorId: string,
  ipAddress?: string,
) {
  const existing = await findUserById(id);

  if (!existing) throw new NotFoundError('User');

  return withUserTransaction(async (tx) => {
    const updated = await updateUserById(id, input, tx);

    await createAuditLog(
      {
        actorId,
        action: 'user.updated',
        targetType: 'user',
        targetId: id,
        metadata: { changedFieldCount: Object.keys(input).length },
        ipAddress,
      },
      tx,
    );

    return toManagedUser(updated);
  });
}

export async function updateMyProfile(id: string, input: UpdateMyProfileInput, ipAddress?: string) {
  const existing = await findUserById(id);
  if (!existing) throw new NotFoundError('User');

  return withUserTransaction(async (tx) => {
    const updated = await updateUserById(id, input, tx);

    await createAuditLog(
      {
        actorId: id,
        action: 'user.profile.updated',
        targetType: 'user',
        targetId: id,
        metadata: { changedFieldCount: Object.keys(input).length },
        ipAddress,
      },
      tx,
    );

    return toManagedUser(updated);
  });
}

export async function updateUserStatus(
  id: string,
  status: AccountStatus,
  actorId: string,
  ipAddress?: string,
) {
  if (id === actorId && status !== 'ACTIVE') {
    throw new ForbiddenError('You cannot deactivate your own account');
  }

  return withUserTransaction(async (tx) => {
    await lockUserAndSuperAdmins(id, tx);

    const existing = await findUserById(id, tx);

    if (!existing) throw new NotFoundError('User');

    if (existing.isSuperAdmin && existing.status === 'ACTIVE' && status !== 'ACTIVE') {
      const activeSuperAdminCount = await countActiveSuperAdmins(tx);

      if (activeSuperAdminCount <= 1) {
        throw new ForbiddenError('Cannot deactivate the last active Super Admin');
      }
    }

    const isFirstApproval =
      status === 'ACTIVE' && existing.status !== 'ACTIVE' && !existing.approvedAt;
    const updated = await updateUserStatusById(
      id,
      { status, ...(isFirstApproval ? { approvedAt: new Date(), approvedById: actorId } : {}) },
      tx,
    );

    await createAuditLog(
      {
        actorId,
        action: 'user.status.changed',
        targetType: 'user',
        targetId: id,
        metadata: {
          previousStatus: existing.status,
          newStatus: status,
        },
        ipAddress,
      },
      tx,
    );

    return toManagedUser(updated);
  });
}
