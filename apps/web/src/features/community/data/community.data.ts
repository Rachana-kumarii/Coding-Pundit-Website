import type { Discussion, DiscussionCategory } from '../interfaces/discussion.interface';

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
    tag: 'LeetCode',
    link: { label: 'Practise problems', href: '/practice' },
  },
  {
    id: '2',
    title: 'How do you deploy a React app on Vercel?',
    excerpt: 'A step-by-step walkthrough for a first deployment, from repository to live URL.',
    categoryId: 'web',
    tag: 'React',
    link: { label: 'Open web resources', href: '/learn/resources#web-development' },
  },
  {
    id: '3',
    title: 'Project idea: an AI study buddy',
    excerpt: 'Looking for suggestions on scope and tech stack for an AI-powered study assistant.',
    categoryId: 'projects',
    tag: 'AI/ML',
    link: { label: 'See project ideas', href: '/learn/resources#projects' },
  },
];
