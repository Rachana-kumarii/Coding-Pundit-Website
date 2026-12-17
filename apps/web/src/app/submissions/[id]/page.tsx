import type { Metadata } from 'next';

import { SubmissionDetailSection } from '@/sections/submissions/SubmissionDetailSection';

export const metadata: Metadata = {
  title: 'Submission Details',
  description: 'View source code and test case results for a coding submission.',
};

export default function SubmissionDetailPage() {
  return <SubmissionDetailSection />;
}
