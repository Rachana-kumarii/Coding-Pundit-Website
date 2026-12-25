import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getLessonBySlug, getLessonSummaries } from '@/features/learn';
import { LessonSection } from '@/sections/learn/lesson';

interface LessonPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const lessons = await getLessonSummaries();

  return lessons
    .filter((lesson) => lesson.trackId === 'dsa')
    .map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lesson = await getLessonBySlug(slug);

  return { title: lesson?.title, description: lesson?.description };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug } = await params;
  const lesson = await getLessonBySlug(slug);

  if (!lesson) notFound();

  return <LessonSection lesson={lesson} />;
}
