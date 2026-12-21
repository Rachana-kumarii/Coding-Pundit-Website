import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Profile & Settings',
};

export default function ProfileSettingsLayout({ children }: { children: ReactNode }) {
  return children;
}
