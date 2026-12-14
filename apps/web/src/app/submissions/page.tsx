import type { Metadata } from 'next';

import { SubmissionHistorySection } from '@/sections/submissions';

export const metadata: Metadata = {
  title: 'Submission History',
  description: 'Review your coding submissions and execution results.',
};

export default function SubmissionHistoryPage() {
  return <SubmissionHistorySection />;
}
