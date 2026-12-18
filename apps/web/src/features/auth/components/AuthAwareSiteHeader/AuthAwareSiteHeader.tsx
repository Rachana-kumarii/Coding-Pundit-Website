'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState, useSyncExternalStore } from 'react';

import { SiteHeader } from '@/components/layout/SiteHeader';
import type { CurrentUser } from '@pundit/contracts';

import { getActiveSession, logoutAccount } from '../../lib/auth-api';

const MOCK_USER: CurrentUser = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  email: 'student@example.com',
  fullName: 'Test Student',
  avatarUrl: null,
  rollNumber: null,
  branch: null,
  year: null,
  status: 'ACTIVE',
  isSuperAdmin: false,
  roles: [],
  permissions: [],
};

function subscribeMockMode() {
  return () => {};
}

function getMockModeSnapshot() {
  return (
    process.env.NODE_ENV === 'development' &&
    new URLSearchParams(window.location.search).get('mockUser') === '1'
  );
}

function getServerMockModeSnapshot() {
  return false;
}

export function AuthAwareSiteHeader() {
  const pathname = usePathname();

  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [sessionError, setSessionError] = useState<string | null>(null);

  const isMockMode = useSyncExternalStore(
    subscribeMockMode,
    getMockModeSnapshot,
    getServerMockModeSnapshot,
  );

  useEffect(() => {
    if (isMockMode) return;

    let isCurrent = true;

    void getActiveSession().then((user) => {
      if (isCurrent) {
        setCurrentUser(user);
      }
    });

    return () => {
      isCurrent = false;
    };
  }, [pathname, isMockMode]);

  const handleLogout = async (): Promise<boolean> => {
    setSessionError(null);

    if (isMockMode) {
      window.location.assign(pathname);
      return true;
    }

    try {
      await logoutAccount();
      setCurrentUser(null);
      return true;
    } catch {
      setSessionError('Could not sign out. Please try again.');
      return false;
    }
  };

  const displayedUser = isMockMode ? MOCK_USER : currentUser;

  return (
    <SiteHeader currentUser={displayedUser} onLogout={handleLogout} sessionError={sessionError} />
  );
}
