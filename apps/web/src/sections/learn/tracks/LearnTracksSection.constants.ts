import { BrainCircuit, Code2, LibraryBig, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { LearnTrackId } from '@/features/learn';

import type { LearnTileProps } from './LearnTracksSection.interface';

export const LEARN_TRACK_ICONS: Record<LearnTrackId, LucideIcon> = {
  dsa: BrainCircuit,
  'web-development': Code2,
  'ai-ml': Sparkles,
};

export const LEARN_RESOURCES_TILE: LearnTileProps = {
  title: 'Resources',
  description: 'The best free sites, already picked for you.',
  href: '/learn/resources',
  label: 'Browse',
  icon: LibraryBig,
};
