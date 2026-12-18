import type { Metadata } from 'next';

import { DsaIntroductionSection } from '@/sections/learn/dsa-introduction';

export const metadata: Metadata = {
  title: 'Introduction to DSA',
  description:
    'What data structures and algorithms are, with examples, a quiz and practice problems.',
};

export default function IntroductionToDsaPage() {
  return <DsaIntroductionSection />;
}
