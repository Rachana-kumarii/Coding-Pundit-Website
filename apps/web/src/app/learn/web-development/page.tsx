import type { Metadata } from 'next';

import { CurriculumSection, WEB_DEVELOPMENT_TRACK } from '@/sections/learn/curriculum';

export const metadata: Metadata = {
  title: WEB_DEVELOPMENT_TRACK.title,
  description: WEB_DEVELOPMENT_TRACK.description,
};

export default function WebDevelopmentPage() {
  return <CurriculumSection track={WEB_DEVELOPMENT_TRACK} />;
}
