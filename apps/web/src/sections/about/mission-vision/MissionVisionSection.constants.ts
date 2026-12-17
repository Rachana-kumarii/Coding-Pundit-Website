import { Compass, Eye, Lightbulb, Rocket, Users } from 'lucide-react';

export const MISSION_VISION_EYEBROW = 'What drives us';

export const MISSION_VISION_TITLE = 'Purpose behind every line of code';

export const MISSION_VISION_STATEMENTS = [
  {
    label: 'Our mission',
    title: 'Learn together, build together',
    description:
      'To create an inclusive environment where students develop technical skills, exchange ideas, solve problems and turn their knowledge into practical projects.',
    icon: Compass,
  },
  {
    label: 'Our vision',
    title: 'Empowering future innovators',
    description:
      'To nurture a generation of confident developers and technology leaders who collaborate, innovate and create solutions that make a positive impact.',
    icon: Eye,
  },
];

export const MISSION_VISION_VALUES = [
  {
    title: 'Continuous learning',
    description: 'Keep exploring new technologies and sharpening skills through hands-on practice.',
    icon: Lightbulb,
  },
  {
    title: 'Collaboration',
    description: 'Share knowledge, support fellow developers and build better solutions together.',
    icon: Users,
  },
  {
    title: 'Innovation',
    description:
      'Experiment with fresh ideas, challenge assumptions and build meaningful projects.',
    icon: Rocket,
  },
];
