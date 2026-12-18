import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getLearnTrack } from '@/features/learn';
import { CurriculumSection } from '@/sections/learn/curriculum';

export async function generateMetadata(): Promise<Metadata> {
  const track = await getLearnTrack('ai-ml');

  return { title: track?.title, description: track?.description };
}

export default async function AiMlPage() {
  const track = await getLearnTrack('ai-ml');

  if (!track) notFound();

  return <CurriculumSection track={track} />;
}
