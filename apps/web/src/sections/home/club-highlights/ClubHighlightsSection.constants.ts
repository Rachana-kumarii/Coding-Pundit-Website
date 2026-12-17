import { BookMarked, Rocket, Trophy } from 'lucide-react';

export const CLUB_HIGHLIGHTS_EYEBROW = 'Club highlights';

export const CLUB_HIGHLIGHTS_TITLE = 'More than a coding club';

export const CLUB_HIGHLIGHTS_DESCRIPTION =
  'From learning resources to project showcases — find your next step.';

export const CLUB_HIGHLIGHTS = [
  {
    title: 'What we showcase',
    icon: Rocket,
    items: [
      'Project showcases',
      'Open-source contributions',
      'Peer learning groups',
      'Industry talks',
    ],
  },
  {
    title: 'What we celebrate',
    icon: Trophy,
    items: ['Hackathon participation', 'Student project launches', 'Coding contest results'],
  },
  {
    title: 'What we share',
    icon: BookMarked,
    items: ['DSA practice sheets', 'Web development guides', 'Git and GitHub resources'],
  },
];
