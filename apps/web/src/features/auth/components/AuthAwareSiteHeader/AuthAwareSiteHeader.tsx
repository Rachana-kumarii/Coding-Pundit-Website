'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { SiteHeader } from '@/components/layout/SiteHeader';
import type { CurrentUser } from '@pundit/contracts';

import { getActiveSession, logoutAccount } from '../../lib/auth-api';

export function AuthAwareSiteHeader() {
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [sessionError, setSessionError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    void getActiveSession().then((user) => {
      if (isCurrent) setCurrentUser(user);
    });

    return () => {
      isCurrent = false;
    };
  }, [pathname]);

  const handleLogout = async (): Promise<boolean> => {
    setSessionError(null);

    try {
      await logoutAccount();
      setCurrentUser(null);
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
