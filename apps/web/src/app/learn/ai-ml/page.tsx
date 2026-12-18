import type { Metadata } from 'next';

import { CurriculumSection, AI_ML_TRACK } from '@/sections/learn/curriculum';

export const metadata: Metadata = {
  title: AI_ML_TRACK.title,
  description: AI_ML_TRACK.description,
};

export default function AiMlPage() {
  return <CurriculumSection track={AI_ML_TRACK} />;
}
