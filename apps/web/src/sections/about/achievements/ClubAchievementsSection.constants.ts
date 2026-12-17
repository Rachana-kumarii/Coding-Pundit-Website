import { CalendarDays, Code2, Trophy, Users } from 'lucide-react';

export const CLUB_ACHIEVEMENTS_EYEBROW = 'Our impact';

export const CLUB_ACHIEVEMENTS_TITLE = 'Small steps. Meaningful progress.';

export const CLUB_ACHIEVEMENTS_DESCRIPTION =
  'Every learning session, project and collaboration contributes to a stronger technical community.';

export const CLUB_ACHIEVEMENTS = [
  {
    value: '500+',
    label: 'Community members',
    description: 'Curious minds learning and growing together.',
    icon: Users,
  },
  {
    value: '50+',
    label: 'Events & workshops',
    description: 'Opportunities to learn, practise and collaborate.',
    icon: CalendarDays,
  },
  {
    value: '1000+',
    label: 'Questions solved',
    description: 'Problems solved through consistent practice and learning.',
    icon: Code2,
  },
  {
    value: '30+',
    label: 'Projects built',
    description: 'Ideas explored through practical development.',
    icon: Trophy,
  },
];
