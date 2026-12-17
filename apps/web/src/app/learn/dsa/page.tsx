import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Clock3, Code2, Layers3 } from 'lucide-react';

const modules = [
  {
    number: '01',
    title: 'Introduction to DSA',
    description: 'Understand data structures, algorithms and how problem solving works.',
    topics: ['What is DSA?', 'Types of data structures', 'Algorithms', 'Problem-solving approach'],
    duration: '2 hours',
    slug: 'introduction-to-dsa',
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
];

export default function DsaPage() {
  return (
    <main className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          href="/learn"
          className="text-muted-foreground hover:text-primary mb-8 inline-flex items-center gap-2 text-sm"
        >
          <ArrowLeft className="size-4" />
          Back to Learning Paths
        </Link>

        <section className="mb-12">
          <p className="text-primary mb-3 font-mono text-xs uppercase tracking-[0.2em]">
            Learning Path 01
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">DSA & Problem Solving</h1>

          <p className="text-muted-foreground mt-5 max-w-3xl leading-7">
            Build strong programming fundamentals and learn how to solve problems efficiently using
            data structures and algorithms.
          </p>
        </section>

        <section className="mb-12 grid gap-4 sm:grid-cols-3">
          {[
            { icon: BookOpen, label: 'Modules', value: '08' },
            { icon: Layers3, label: 'Learning Level', value: 'Beginner to Advanced' },
            { icon: Clock3, label: 'Estimated Duration', value: '36 Hours' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="border-border bg-card rounded-xl border p-5">
                <Icon className="text-primary mb-3 size-5" />
                <p className="text-muted-foreground text-sm">{item.label}</p>
                <p className="mt-1 font-semibold">{item.value}</p>
              </div>
            );
          })}
        </section>

        <section>
          <div className="mb-7">
            <h2 className="text-2xl font-semibold">Course Curriculum</h2>
            <p className="text-muted-foreground mt-2 text-sm">
              Complete each module in sequence to build your DSA knowledge.
            </p>
          </div>

          <div className="space-y-4">
            {modules.map((module) => (
              <article
                key={module.number}
                className="border-border bg-card rounded-xl border p-5 sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <span className="text-primary font-mono text-sm">{module.number}</span>

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{module.title}</h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-6">
                      {module.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {module.topics.map((topic) => (
                        <span
                          key={topic}
                          className="border-border text-muted-foreground rounded-full border px-3 py-1 text-xs"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    <div className="border-border mt-5 flex items-center justify-between border-t pt-4">
                      <span className="text-muted-foreground text-xs">{module.duration}</span>

                      {module.slug ? (
                        <Link
                          href={`/learn/dsa/${module.slug}`}
                          className="text-primary inline-flex items-center gap-2 text-sm font-medium"
                        >
                          Start Learning
                          <ArrowRight className="size-4" />
                        </Link>
                      ) : (
                        <span className="text-muted-foreground text-xs">Coming soon</span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
