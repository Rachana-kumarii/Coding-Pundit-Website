import type { Permission, Role } from '../../roles/types/role.types';
import type { BranchCode, StudyYear } from '../../auth/dto/auth.dto';
import type { ACCOUNT_STATUS } from '../constants/account-status.constants';

export type AccountStatus = (typeof ACCOUNT_STATUS)[keyof typeof ACCOUNT_STATUS];

export interface CurrentUser {
  id: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
  rollNumber: string | null;
  branch: BranchCode | null;
  year: StudyYear | null;
  status: AccountStatus;
  isSuperAdmin: boolean;
  roles: Role[];
  permissions: Permission[];
}

export interface PublicMember {
  id: string;
  fullName: string;
  avatarUrl: string | null;
  title: string | null;
}

export interface ManagedUser {
  id: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
  rollNumber: string | null;
  branch: BranchCode | null;
  year: StudyYear | null;
  status: AccountStatus;
  isSuperAdmin: boolean;
  roles: Role[];
  createdAt: string;
  updatedAt: string;
}
