'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { SiteHeader } from '@/components/layout/SiteHeader';
import type { CurrentUser } from '@pundit/contracts';

import { PROFILE_UPDATED_EVENT } from '../../constants';
import { getActiveSession, logoutAccount } from '../../lib/auth-api';

export function AuthAwareSiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [sessionError, setSessionError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    const loadUser = () =>
      getActiveSession()
        .then((user) => {
          if (isCurrent) setCurrentUser(user);
        })
        .catch(() => undefined);

    void loadUser();
    window.addEventListener(PROFILE_UPDATED_EVENT, loadUser);

    return () => {
      isCurrent = false;
      window.removeEventListener(PROFILE_UPDATED_EVENT, loadUser);
    };
  }, [pathname]);

  const handleLogout = async (): Promise<boolean> => {
    setSessionError(null);

    try {
      await logoutAccount();
      setCurrentUser(null);
      router.push('/');
      return true;
    } catch {
      setSessionError('Could not sign out. Please try again.');
      return false;
    }
  };

  return (
    <SiteHeader currentUser={currentUser} onLogout={handleLogout} sessionError={sessionError} />
  );
}
