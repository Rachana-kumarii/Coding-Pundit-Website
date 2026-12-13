'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { SiteHeader } from '@/components/layout/SiteHeader';

import { getActiveSession, logoutAccount } from '../../lib/auth-api';

export function AuthAwareSiteHeader() {
  const pathname = usePathname();
  const [userName, setUserName] = useState<string | null>(null);
  const [sessionError, setSessionError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    void getActiveSession().then((user) => {
      if (isCurrent) setUserName(user?.fullName ?? null);
    });

    return () => {
      isCurrent = false;
    };
  }, [pathname]);

  const handleLogout = async (): Promise<boolean> => {
    setSessionError(null);

    try {
      await logoutAccount();
      setUserName(null);
      return true;
    } catch {
      setSessionError('Could not sign out. Please try again.');
      return false;
    }
  };

  return <SiteHeader userName={userName} onLogout={handleLogout} sessionError={sessionError} />;
}
