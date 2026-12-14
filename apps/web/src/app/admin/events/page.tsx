import type { Metadata } from 'next';

import { AdminEventsSection } from '@/sections/admin/events';

export const metadata: Metadata = {
  title: 'Manage Events | Admin',
  description: 'Create and manage Coding Pundit events.',
};

export default function AdminEventsPage() {
  return <AdminEventsSection />;
}
