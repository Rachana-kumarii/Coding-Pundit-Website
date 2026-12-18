import { BrainCircuit, Code2, FileText, Globe, Lightbulb } from 'lucide-react';

export const RESOURCES_TITLE = 'Learning Resources';

export const RESOURCES_DESCRIPTION =
  'Explore carefully selected documentation, coding platforms, tutorials and project resources to support your learning journey.';

export const RESOURCE_GROUPS = [
  {
    title: 'DSA & Problem Solving',
    description: 'Practice algorithms, data structures and coding interview questions.',
    icon: Code2,
    resources: [
      {
        name: 'LeetCode',
        description: 'Practice coding problems and prepare for technical interviews.',
        url: 'https://leetcode.com/',
      },
      {
        name: 'GeeksforGeeks',
        description: 'Learn computer science concepts with tutorials and examples.',
        url: 'https://www.geeksforgeeks.org/',
      },
      {
        name: 'HackerRank',
        description: 'Improve programming skills through coding challenges.',
        url: 'https://www.hackerrank.com/',
      },
    ],
  },
  {
    title: 'Web Development',
    description: 'Learn frontend, backend and full-stack development.',
    icon: Globe,
    resources: [
      {
        name: 'MDN Web Docs',
        description: 'Detailed documentation for HTML, CSS and JavaScript.',
        url: 'https://developer.mozilla.org/',
      },
      {
        name: 'freeCodeCamp',
        description: 'Learn web development through hands-on lessons and projects.',
        url: 'https://www.freecodecamp.org/',
      },
      {
        name: 'W3Schools',
        description: 'Beginner-friendly tutorials and interactive examples.',
        url: 'https://www.w3schools.com/',
      },
    ],
  },
  {
    title: 'AI & Machine Learning',
    description: 'Explore machine learning, datasets and artificial intelligence.',
    icon: BrainCircuit,
    resources: [
      {
        name: 'Kaggle',
        description: 'Explore datasets, notebooks and machine learning competitions.',
        url: 'https://www.kaggle.com/',
      },
      {
        name: 'Google Machine Learning',
        description: 'Study machine learning concepts through Google resources.',
        url: 'https://developers.google.com/machine-learning',
      },
      {
        name: 'Scikit-learn',
        description: 'Learn practical machine learning with Python documentation.',
        url: 'https://scikit-learn.org/stable/',
      },
    ],
  },
  {
    title: 'Programming & Documentation',
    description: 'Use official references to strengthen your programming fundamentals.',
    icon: FileText,
    resources: [
      {
        name: 'Java Documentation',
        description: 'Official Java language and platform documentation.',
        url: 'https://docs.oracle.com/en/java/',
      },
      {
        name: 'Python Documentation',
        description: 'Official Python tutorials, language references and guides.',
        url: 'https://docs.python.org/3/',
      },
      {
        name: 'GitHub',
        description: 'Explore open-source projects and collaborate with developers.',
        url: 'https://github.com/',
      },
    ],
  },
  {
    title: 'Roadmaps & Project Ideas',
    description: 'Plan your learning journey and build practical projects.',
    icon: Lightbulb,
    resources: [
      {
        name: 'Roadmap.sh',
        description: 'Follow visual roadmaps for different development careers.',
        url: 'https://roadmap.sh/',
      },
      {
        name: 'GitHub Project Ideas',
        description: 'Discover repositories and ideas for hands-on projects.',
        url: 'https://github.com/topics/project-ideas',
      },
    ],
  },
];
