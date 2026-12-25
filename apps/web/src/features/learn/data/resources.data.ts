import type { LearnResourceGroup } from '../interfaces/resource.interface';

export const learnResourceGroups: LearnResourceGroup[] = [
  {
    id: 'dsa',
    title: 'DSA & Problem Solving',
    description: 'Practice algorithms, data structures and coding interview questions.',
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
    id: 'web-development',
    title: 'Web Development',
    description: 'Learn frontend, backend and full-stack development.',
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
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description: 'Explore machine learning, datasets and artificial intelligence.',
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
    id: 'documentation',
    title: 'Programming & Documentation',
    description: 'Use official references to strengthen your programming fundamentals.',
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
    id: 'projects',
    title: 'Roadmaps & Project Ideas',
    description: 'Plan your learning journey and build practical projects.',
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
