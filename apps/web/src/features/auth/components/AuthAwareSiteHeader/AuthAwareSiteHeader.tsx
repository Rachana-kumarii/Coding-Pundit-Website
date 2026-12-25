'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { SiteHeader } from '@/components/layout/SiteHeader';
import type { CurrentUser } from '@pundit/contracts';

import { SESSION_CHANGED_EVENT } from '../../constants';
import { getActiveSession, logoutAccount } from '../../lib/auth-api';

import type { AuthAwareSiteHeaderProps } from './AuthAwareSiteHeader.interface';

export function AuthAwareSiteHeader({ search }: AuthAwareSiteHeaderProps) {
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
    window.addEventListener(SESSION_CHANGED_EVENT, loadUser);

    return () => {
      isCurrent = false;
      window.removeEventListener(SESSION_CHANGED_EVENT, loadUser);
    };
  }, [pathname]);

  const handleLogout = async (): Promise<boolean> => {
    setSessionError(null);

    try {
      await logoutAccount();
      setCurrentUser(null);
      window.dispatchEvent(new Event(SESSION_CHANGED_EVENT));
      router.push('/');
      return true;
    } catch {
      setSessionError('Could not sign out. Please try again.');
      return false;
    }
  };

  return (
    <SiteHeader
      currentUser={currentUser}
      onLogout={handleLogout}
      sessionError={sessionError}
      search={search}
    />
  );
}
