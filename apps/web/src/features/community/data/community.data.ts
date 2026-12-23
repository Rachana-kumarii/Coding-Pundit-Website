import type { CommunityTile, Discussion, DiscussionCategory } from '../interfaces';

export const communityTiles: CommunityTile[] = [
  {
    title: 'Discussions',
    description: 'Join conversations, exchange ideas and learn from fellow developers.',
    icon: 'message',
    href: '/community/discussions',
  },
  {
    title: 'Doubt Corner',
    description: 'Get help with programming concepts, errors and tricky problems.',
    icon: 'help',
    href: '/community/discussions',
  },
  {
    title: 'Announcements',
    description: 'Stay updated with important community news and club updates.',
    icon: 'announcement',
    href: '/news',
  },
  {
    title: 'Find a Team',
    description: 'Meet developers and find teammates for your next big idea.',
    icon: 'team',
  },
  {
    title: 'Projects',
    description: 'Discover projects, share what you build and get inspired.',
    icon: 'project',
  },
  {
    title: 'Members',
    description: 'Meet the people building and growing the Coding Pundit community.',
    icon: 'member',
    href: '/core-team',
  },
  {
    title: 'Events',
    description: 'Explore workshops, coding contests, talks and club activities.',
    icon: 'event',
    href: '/events',
  },
];

export const placeholderCategories: DiscussionCategory[] = [
  { id: 'dsa', name: 'DSA & Problem Solving' },
  { id: 'web', name: 'Web Development' },
  { id: 'cp', name: 'Competitive Programming' },
  { id: 'projects', name: 'Project Showcase' },
  { id: 'mentorship', name: 'Guidance & Mentorship' },
  { id: 'resources', name: 'Resources & Notes' },
];

export const placeholderDiscussions: Discussion[] = [
  {
    id: '1',
    title: 'LeetCode 75: the best approach to array problems',
    excerpt:
      'Which patterns make array problems click — two pointers, prefix sums, or sliding windows?',
    categoryId: 'dsa',
    tags: ['LeetCode', 'Arrays'],
    author: 'Aarav Sharma',
    votes: 24,
    comments: 8,
    createdAt: '2026-12-21T10:30:00.000Z',
    link: { label: 'Practise problems', href: '/practice' },
  },
  {
    id: '2',
    title: 'How do you deploy a React app on Vercel?',
    excerpt: 'A step-by-step walkthrough for a first deployment, from repository to live URL.',
    categoryId: 'web',
    tags: ['React', 'Deployment'],
    author: 'Meera Patel',
    votes: 17,
    comments: 0,
    createdAt: '2026-12-22T08:15:00.000Z',
    link: { label: 'Open web resources', href: '/learn/resources#web-development' },
  },
  {
    id: '3',
    title: 'Project idea: an AI study buddy',
    excerpt: 'Looking for suggestions on scope and tech stack for an AI-powered study assistant.',
    categoryId: 'projects',
    tags: ['AI/ML', 'Project'],
    author: 'Kabir Singh',
    votes: 11,
    comments: 3,
    createdAt: '2026-12-20T14:45:00.000Z',
    link: { label: 'See project ideas', href: '/learn/resources#projects' },
  },
  {
    id: '4',
    title: 'What helped you stay consistent with daily practice?',
    excerpt:
      'I am starting a daily problem-solving routine. What worked for you when motivation dipped?',
    categoryId: 'mentorship',
    tags: ['Advice', 'Practice'],
    author: 'Ananya Das',
    votes: 9,
    comments: 5,
    createdAt: '2026-12-19T09:00:00.000Z',
    link: { label: 'Explore practice resources', href: '/practice' },
  },
];
