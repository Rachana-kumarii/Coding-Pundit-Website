import type { CurriculumTrack } from './CurriculumSection.interface';

export const DSA_TRACK: CurriculumTrack = {
  number: '01',
  title: 'DSA & Problem Solving',
  description:
    'Build strong programming fundamentals and learn how to solve problems efficiently using data structures and algorithms.',
  curriculumNote: 'Complete each module in sequence to build your DSA knowledge.',
  duration: '36 Hours',
  modules: [
    {
      number: '01',
      title: 'Introduction to DSA',
      description: 'Understand data structures, algorithms and how problem solving works.',
      topics: [
        'What is DSA?',
        'Types of data structures',
        'Algorithms',
        'Problem-solving approach',
      ],
      duration: '2 hours',
      href: '/learn/dsa/introduction-to-dsa',
    },
    {
      number: '02',
      title: 'Time and Space Complexity',
      description: 'Analyze algorithm efficiency using Big O notation.',
      topics: ['Time complexity', 'Space complexity', 'Big O', 'Complexity analysis'],
      duration: '3 hours',
    },
    {
      number: '03',
      title: 'Arrays and Strings',
      description: 'Learn array operations and common string manipulation techniques.',
      topics: ['Array operations', 'Searching', 'Two pointers', 'Sliding window'],
      duration: '5 hours',
    },
    {
      number: '04',
      title: 'Searching and Sorting',
      description: 'Master important searching and sorting algorithms.',
      topics: ['Linear search', 'Binary search', 'Bubble sort', 'Merge sort', 'Quick sort'],
      duration: '5 hours',
    },
    {
      number: '05',
      title: 'Linked Lists',
      description: 'Understand nodes, pointers and linked list operations.',
      topics: ['Singly linked list', 'Doubly linked list', 'Insertion', 'Deletion', 'Reversal'],
      duration: '4 hours',
    },
    {
      number: '06',
      title: 'Stacks and Queues',
      description: 'Learn linear data structures and their real-world applications.',
      topics: ['Stack', 'Queue', 'Circular queue', 'Deque', 'Applications'],
      duration: '4 hours',
    },
    {
      number: '07',
      title: 'Trees and Graphs',
      description: 'Explore hierarchical and network-based data structures.',
      topics: ['Binary trees', 'BST', 'AVL trees', 'BFS', 'DFS'],
      duration: '7 hours',
    },
    {
      number: '08',
      title: 'Dynamic Programming',
      description: 'Solve complex problems by breaking them into smaller subproblems.',
      topics: ['Recursion', 'Memoization', 'Tabulation', 'Classic DP problems'],
      duration: '6 hours',
    },
  ],
};

export const WEB_DEVELOPMENT_TRACK: CurriculumTrack = {
  number: '02',
  title: 'Web Development',
  description:
    'Learn to create responsive and interactive websites, understand frontend and backend technologies, and build real-world applications.',
  curriculumNote: 'Follow these modules to become a web developer.',
  duration: '45 Hours',
  modules: [
    {
      number: '01',
      title: 'Introduction to Web Development',
      description:
        'Understand how websites work and learn frontend, backend and full-stack development.',
      topics: ['How the web works', 'Frontend', 'Backend', 'Full-stack'],
      duration: '2 hours',
    },
    {
      number: '02',
      title: 'HTML Fundamentals',
      description: 'Build the structure of web pages using HTML.',
      topics: ['Elements', 'Attributes', 'Forms', 'Semantic HTML'],
      duration: '4 hours',
    },
    {
      number: '03',
      title: 'CSS Fundamentals',
      description: 'Learn styling, layouts and responsive design.',
      topics: ['Selectors', 'Box model', 'Flexbox', 'Grid'],
      duration: '5 hours',
    },
    {
      number: '04',
      title: 'JavaScript',
      description: 'Add logic and interactivity to websites.',
      topics: ['Variables', 'Functions', 'DOM', 'Events', 'ES6'],
      duration: '7 hours',
    },
    {
      number: '05',
      title: 'React.js',
      description: 'Build reusable and interactive user interfaces.',
      topics: ['Components', 'Props', 'State', 'Hooks'],
      duration: '6 hours',
    },
    {
      number: '06',
      title: 'Next.js',
      description: 'Build modern full-stack applications using React.',
      topics: ['Routing', 'Server components', 'API routes', 'Rendering'],
      duration: '5 hours',
    },
    {
      number: '07',
      title: 'Backend Development',
      description: 'Understand servers, APIs and backend architecture.',
      topics: ['Node.js', 'Express', 'REST APIs', 'Authentication'],
      duration: '6 hours',
    },
    {
      number: '08',
      title: 'Databases',
      description: 'Learn how applications store and retrieve information.',
      topics: ['SQL', 'PostgreSQL', 'CRUD', 'Database design'],
      duration: '4 hours',
    },
    {
      number: '09',
      title: 'Projects and Deployment',
      description: 'Apply your skills by building and deploying real projects.',
      topics: ['Git', 'GitHub', 'Deployment', 'Portfolio'],
      duration: '6 hours',
    },
  ],
};

export const AI_ML_TRACK: CurriculumTrack = {
  number: '03',
  title: 'AI & Machine Learning',
  description:
    'Explore artificial intelligence, learn Python and understand how machine learning models discover patterns and make predictions.',
  curriculumNote: 'Follow these modules to build your AI and ML knowledge.',
  duration: '42 Hours',
  modules: [
    {
      number: '01',
      title: 'Introduction to AI and Machine Learning',
      description:
        'Understand artificial intelligence, machine learning and their real-world applications.',
      topics: ['What is AI?', 'What is ML?', 'Types of ML', 'AI applications'],
      duration: '2 hours',
    },
    {
      number: '02',
      title: 'Python Fundamentals',
      description: 'Learn Python programming concepts required for AI and data science.',
      topics: ['Variables', 'Data types', 'Loops', 'Functions', 'OOP'],
      duration: '5 hours',
    },
    {
      number: '03',
      title: 'NumPy and Pandas',
      description: 'Work with numerical data and organize datasets efficiently.',
      topics: ['NumPy arrays', 'Pandas Series', 'DataFrames', 'Data cleaning'],
      duration: '5 hours',
    },
    {
      number: '04',
      title: 'Data Analysis and Visualization',
      description: 'Explore datasets and communicate insights using visualizations.',
      topics: ['Data exploration', 'Matplotlib', 'Seaborn', 'Statistics'],
      duration: '4 hours',
    },
    {
      number: '05',
      title: 'Mathematics for Machine Learning',
      description: 'Understand the mathematical foundations behind machine learning.',
      topics: ['Linear algebra', 'Probability', 'Statistics', 'Calculus'],
      duration: '6 hours',
    },
    {
      number: '06',
      title: 'Machine Learning Algorithms',
      description: 'Learn how algorithms make predictions from data.',
      topics: ['Linear regression', 'Decision trees', 'KNN', 'Clustering'],
      duration: '7 hours',
    },
    {
      number: '07',
      title: 'Deep Learning',
      description: 'Explore neural networks and modern deep learning techniques.',
      topics: ['Neural networks', 'Activation functions', 'CNN', 'RNN'],
      duration: '7 hours',
    },
    {
      number: '08',
      title: 'AI Projects',
      description: 'Apply your knowledge to practical machine learning projects.',
      topics: ['Data preparation', 'Model training', 'Evaluation', 'Deployment'],
      duration: '6 hours',
    },
  ],
};
