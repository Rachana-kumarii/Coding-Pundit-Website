'use client';

import { useSearchParams } from 'next/navigation';

import {
  PASSWORD_RESET_SUCCESS_MESSAGE,
  PASSWORD_RESET_SUCCESS_PARAM,
} from '../../constants/auth-form.constants';
import { AuthNotice } from '../AuthNotice';

export function PasswordResetNotice() {
  const searchParams = useSearchParams();

  if (searchParams.get(PASSWORD_RESET_SUCCESS_PARAM) !== 'success') return null;

  return (
    <div className="mb-5">
      <AuthNotice message={PASSWORD_RESET_SUCCESS_MESSAGE} />
    </div>
  );
}
