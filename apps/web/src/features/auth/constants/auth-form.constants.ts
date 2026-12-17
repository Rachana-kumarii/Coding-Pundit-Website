import type { BranchCode, StudyYear } from '@pundit/contracts/auth';

export const PASSWORD_MISMATCH_MESSAGE = 'Passwords do not match';

export const REGISTRATION_SUCCESS_MESSAGE =
  'Your application was received. An administrator must approve your account before you can log in.';

export const YEAR_OPTIONS = [
  { value: '1', label: '1st year' },
  { value: '2', label: '2nd year' },
  { value: '3', label: '3rd year' },
  { value: '4', label: '4th year' },
] as const satisfies readonly { value: StudyYear; label: string }[];

export const BRANCH_OPTIONS = [
  { value: 'CS', label: 'Computer Science and Engineering (CSE)' },
  { value: 'EC', label: 'Electronics and Communication Engineering (ECE)' },
  { value: 'EE', label: 'Electrical Engineering (EE)' },
  { value: 'ME', label: 'Mechanical Engineering (ME)' },
  { value: 'CE', label: 'Civil Engineering (CE)' },
  { value: 'BT', label: 'Biotechnology (BT)' },
] as const satisfies readonly { value: BranchCode; label: string }[];
