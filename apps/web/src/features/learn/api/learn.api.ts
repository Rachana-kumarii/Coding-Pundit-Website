import { lessons } from '../data/lessons.data';
import { learnResourceGroups } from '../data/resources.data';
import { learnTracks } from '../data/tracks.data';
import type { Lesson, LessonSummary } from '../interfaces/lesson.interface';
import type { LearnResourceGroup } from '../interfaces/resource.interface';
import type { LearnTrack, LearnTrackId } from '../interfaces/track.interface';
import { toLessonSummary } from '../lib/to-lesson-summary';

export async function getLearnTracks(): Promise<LearnTrack[]> {
  return learnTracks;
}

export async function getLearnTrack(id: LearnTrackId): Promise<LearnTrack | null> {
  return learnTracks.find((track) => track.id === id) ?? null;
}

export async function getLessonSummaries(): Promise<LessonSummary[]> {
  return lessons.map(toLessonSummary);
}

export async function getLessonBySlug(slug: string): Promise<Lesson | null> {
  return lessons.find((lesson) => lesson.slug === slug) ?? null;
}

export async function getLearnResourceGroups(): Promise<LearnResourceGroup[]> {
  return learnResourceGroups;
}
