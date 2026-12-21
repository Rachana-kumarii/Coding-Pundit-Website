import { PERMISSIONS, type Permission } from '@pundit/contracts';

import { ForbiddenError } from '@/lib/errors';

export interface ContentActor {
  id: string;
  isSuperAdmin: boolean;
  permissions: string[];
}

type ContentStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
type ContentChange = { status?: ContentStatus | undefined };

function assertPermission(actor: ContentActor, permission: Permission): void {
  if (!actor.isSuperAdmin && !actor.permissions.includes(permission)) {
    throw new ForbiddenError();
  }
}

function changesFields({ status: _status, ...fields }: ContentChange): boolean {
  return Object.keys(fields).length > 0;
}

export function assertCanChangeContent(actor: ContentActor, change: ContentChange): void {
  if (change.status) assertPermission(actor, PERMISSIONS.CONTENT_PUBLISH);
  if (changesFields(change)) assertPermission(actor, PERMISSIONS.CONTENT_WRITE);
}

export function assertCanEditItem(
  actor: ContentActor,
  change: ContentChange,
  currentStatus: ContentStatus,
): void {
  if (currentStatus === 'PUBLISHED' && changesFields(change)) {
    assertPermission(actor, PERMISSIONS.CONTENT_PUBLISH);
  }
}
