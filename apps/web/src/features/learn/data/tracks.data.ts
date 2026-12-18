import type { LearnTrack } from '../interfaces/track.interface';

export const learnTracks: LearnTrack[] = [
  {
    id: 'dsa',
    title: 'DSA & Problem Solving',
    tagline: 'Think clearly, code faster, crack interviews.',
    href: '/learn/dsa',
    description:
      'Build strong programming fundamentals and learn how to solve problems efficiently using data structures and algorithms.',
    resourcesHref: '/learn/resources#dsa',
    modules: [
      {
        number: '01',
        title: 'Introduction to DSA',
        topics: [
          'What is DSA?',
          'Types of data structures',
          'Algorithms',
          'Problem-solving approach',
        ],
        lessonSlug: 'introduction-to-dsa',
      },
      {
        number: '02',
        title: 'Time and Space Complexity',
        topics: ['Time complexity', 'Space complexity', 'Big O', 'Complexity analysis'],
        lessonSlug: 'time-and-space-complexity',
      },
      {
        number: '03',
        title: 'Arrays and Strings',
        topics: ['Array operations', 'Searching', 'Two pointers', 'Sliding window'],
      },
      {
        number: '04',
        title: 'Searching and Sorting',
        topics: ['Linear search', 'Binary search', 'Bubble sort', 'Merge sort', 'Quick sort'],
        lessonSlug: 'searching-and-sorting',
      },
      {
        number: '05',
        title: 'Linked Lists',
        topics: ['Singly linked list', 'Doubly linked list', 'Insertion', 'Deletion', 'Reversal'],
      },
      {
        number: '06',
        title: 'Stacks and Queues',
        topics: ['Stack', 'Queue', 'Circular queue', 'Deque', 'Applications'],
      },
      {
        number: '07',
        title: 'Trees and Graphs',
        topics: ['Binary trees', 'BST', 'AVL trees', 'BFS', 'DFS'],
      },
      {
        number: '08',
        title: 'Dynamic Programming',
        topics: ['Recursion', 'Memoization', 'Tabulation', 'Classic DP problems'],
      },
    ],
  },

  {
    id: 'web-development',
    title: 'Web Development',
    tagline: 'Build and ship real websites.',
    href: '/learn/web-development',
    description:
      'Learn to create responsive and interactive websites, understand frontend and backend technologies, and build real-world applications.',
    resourcesHref: '/learn/resources#web-development',
    modules: [
      {
        number: '01',
        title: 'Introduction to Web Development',
        topics: ['How the web works', 'Frontend', 'Backend', 'Full-stack'],
      },
      {
        number: '02',
        title: 'HTML Fundamentals',
        topics: ['Elements', 'Attributes', 'Forms', 'Semantic HTML'],
      },
      {
        number: '03',
        title: 'CSS Fundamentals',
        topics: ['Selectors', 'Box model', 'Flexbox', 'Grid'],
      },
      {
        number: '04',
        title: 'JavaScript',
        topics: ['Variables', 'Functions', 'DOM', 'Events', 'ES6'],
      },
      {
        number: '05',
        title: 'React.js',
        topics: ['Components', 'Props', 'State', 'Hooks'],
      },
      {
        number: '06',
        title: 'Next.js',
        topics: ['Routing', 'Server components', 'API routes', 'Rendering'],
      },
      {
        number: '07',
        title: 'Backend Development',
        topics: ['Node.js', 'Express', 'REST APIs', 'Authentication'],
      },
      {
        number: '08',
        title: 'Databases',
        topics: ['SQL', 'PostgreSQL', 'CRUD', 'Database design'],
      },
      {
        number: '09',
        title: 'Projects and Deployment',
        topics: ['Git', 'GitHub', 'Deployment', 'Portfolio'],
      },
    ],
  },

  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    tagline: 'Teach a computer to spot patterns.',
    href: '/learn/ai-ml',
    description:
      'Explore artificial intelligence, learn Python and understand how machine learning models discover patterns and make predictions.',
    resourcesHref: '/learn/resources#ai-ml',
    modules: [
      {
        number: '01',
        title: 'Introduction to AI and Machine Learning',
        topics: ['What is AI?', 'What is ML?', 'Types of ML', 'AI applications'],
      },
      {
        number: '02',
        title: 'Python Fundamentals',
        topics: ['Variables', 'Data types', 'Loops', 'Functions', 'OOP'],
      },
      {
        number: '03',
        title: 'NumPy and Pandas',
        topics: ['NumPy arrays', 'Pandas Series', 'DataFrames', 'Data cleaning'],
      },
      {
        number: '04',
        title: 'Data Analysis and Visualization',
        topics: ['Data exploration', 'Matplotlib', 'Seaborn', 'Statistics'],
      },
      {
        number: '05',
        title: 'Mathematics for Machine Learning',
        topics: ['Linear algebra', 'Probability', 'Statistics', 'Calculus'],
      },
      {
        number: '06',
        title: 'Machine Learning Algorithms',
        topics: ['Linear regression', 'Decision trees', 'KNN', 'Clustering'],
      },
      {
        number: '07',
        title: 'Deep Learning',
        topics: ['Neural networks', 'Activation functions', 'CNN', 'RNN'],
      },
      {
        number: '08',
        title: 'AI Projects',
        topics: ['Data preparation', 'Model training', 'Evaluation', 'Deployment'],
      },
    ],
  },
];
