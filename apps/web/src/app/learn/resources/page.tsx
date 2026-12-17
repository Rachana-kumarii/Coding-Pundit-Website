import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Code2,
  ExternalLink,
  FileText,
  Globe,
  BrainCircuit,
  Lightbulb,
  GitBranch,
} from 'lucide-react';

const resourceGroups = [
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

export default function ResourcesPage() {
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
            Learning Path 04
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Learning Resources</h1>
          <p className="text-muted-foreground mt-5 max-w-3xl leading-7">
            Explore carefully selected documentation, coding platforms, tutorials and project
            resources to support your learning journey.
          </p>
        </section>

        <section className="mb-12 grid gap-4 sm:grid-cols-3">
          {[
            { icon: BookOpen, label: 'Resource Categories', value: '05' },
            { icon: GitBranch, label: 'Learning Platforms', value: '14' },
            { icon: Code2, label: 'Learning Areas', value: '04' },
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

        <div className="space-y-12">
          {resourceGroups.map((group) => {
            const Icon = group.icon;

            return (
              <section key={group.title}>
                <div className="mb-5 flex items-start gap-3">
                  <div className="bg-primary/10 text-primary rounded-lg p-3">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">{group.title}</h2>
                    <p className="text-muted-foreground mt-1 text-sm">{group.description}</p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {group.resources.map((resource) => (
                    <article
                      key={resource.name}
                      className="border-border bg-card hover:border-primary/50 rounded-xl border p-5 transition-colors"
                    >
                      <h3 className="font-semibold">{resource.name}</h3>
                      <p className="text-muted-foreground mt-2 min-h-12 text-sm leading-6">
                        {resource.description}
                      </p>
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-medium"
                      >
                        Visit Resource
                        <ExternalLink className="size-4" />
                      </a>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
