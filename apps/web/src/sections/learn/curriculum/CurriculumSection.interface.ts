import type { Route } from 'next';

export interface CurriculumModule {
  number: string;
  title: string;
  description: string;
  topics: string[];
  duration: string;
  href?: Route;
}

export interface CurriculumTrack {
  number: string;
  title: string;
  description: string;
  curriculumNote: string;
  duration: string;
  modules: CurriculumModule[];
}

export interface CurriculumSectionProps {
  track: CurriculumTrack;
}
