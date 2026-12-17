import type { Metadata } from 'next';

import { AdminProblemsSection } from '@/sections/admin/problems';

export const metadata: Metadata = {
  title: 'Manage Problems | Admin',
  description: 'Create, edit and manage Coding Pundit problems.',
};

export default function AdminProblemsPage() {
  return <AdminProblemsSection />;
}
