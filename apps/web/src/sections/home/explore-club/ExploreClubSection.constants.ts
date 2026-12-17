import { BookOpen, CalendarDays, Code2, Trophy, Users } from 'lucide-react';

export const EXPLORE_CLUB_EYEBROW = 'What we do';

export const EXPLORE_CLUB_TITLE = 'Everything you need to grow as a developer';

export const EXPLORE_CLUB_DESCRIPTION =
  'Learn, collaborate, compete and create — five ways to get involved with the club.';

export const EXPLORE_CLUB_ITEMS = [
  {
    title: 'Projects',
    description: 'Build real-world software with a team.',
    icon: Code2,
    size: 'wide',
    visual: 'projects',
  },
  {
    title: 'Competitions',
    description: 'Hackathons and coding contests.',
    icon: Trophy,
    size: 'wide',
    visual: 'competitions',
  },
  {
    title: 'Learning',
    description: 'Sessions on new tools and skills.',
    icon: BookOpen,
    size: 'compact',
    visual: 'learning',
  },
  {
    title: 'Community',
    description: 'Meet developers across every year.',
    icon: Users,
    size: 'compact',
    visual: 'community',
  },
  {
    title: 'Events',
    description: 'Workshops, talks and seminars.',
    icon: CalendarDays,
    size: 'compact',
    visual: 'events',
  },
] as const;

export const EXPLORE_CLUB_TILE_CLASSES = {
  wide: 'lg:col-span-3',
  compact: 'lg:col-span-2 sm:last:col-span-2 lg:last:col-span-2',
} as const;

export const EXPLORE_CLUB_AVATAR_LIMIT = 5;

export const EXPLORE_CLUB_LEARNING_TRACKS = [
  { id: 'dsa', label: 'DSA', width: 'w-[82%]' },
  { id: 'web', label: 'Web', width: 'w-[64%]' },
  { id: 'git', label: 'Git', width: 'w-[46%]' },
] as const;

export const EXPLORE_CLUB_PODIUM = [
  { id: 'second', height: 'h-[58%]', label: '2' },
  { id: 'first', height: 'h-[86%]', label: '1' },
  { id: 'third', height: 'h-[40%]', label: '3' },
] as const;

export const EXPLORE_CLUB_CALENDAR_DAYS = Array.from({ length: 28 }, (_, day) => ({
  id: `day-${day + 1}`,
  isMarked: [2, 8, 13, 19, 23].includes(day),
}));
