import type { Metadata } from 'next';

import { CurriculumSection, DSA_TRACK } from '@/sections/learn/curriculum';

export const metadata: Metadata = {
  title: DSA_TRACK.title,
  description: DSA_TRACK.description,
};

export default function DsaPage() {
  return <CurriculumSection track={DSA_TRACK} />;
}
