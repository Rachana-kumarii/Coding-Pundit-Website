import type { Route } from 'next';
import Link from 'next/link';
import { ArrowRight, BrainCircuit, Code2, Database, LibraryBig } from 'lucide-react';

import { ContentColumn } from '@/components';

const tracks = [
  {
    id: 'dsa',
    number: '01',
    title: 'DSA & Problem Solving',
    description:
      'Build strong problem-solving skills through data structures, algorithms and consistent coding practice.',
    topics: ['Arrays & Strings', 'Linked Lists', 'Trees & Graphs', 'Dynamic Programming'],
    icon: BrainCircuit,
    level: 'Beginner to Advanced',
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web Development',
    description:
      'Learn to build modern, responsive and full-stack applications using industry-standard technologies.',
    topics: ['HTML, CSS & JavaScript', 'React & Next.js', 'Node.js & APIs', 'Databases'],
    icon: Code2,
    level: 'Beginner to Advanced',
  },
  {
    id: 'ai-ml',
    number: '03',
    title: 'AI & Machine Learning',
    description:
      'Understand the mathematics, tools and machine learning concepts behind intelligent applications.',
    topics: ['Python & NumPy', 'Pandas & Visualization', 'Machine Learning', 'Deep Learning'],
    icon: Database,
    level: 'Beginner to Advanced',
  },
  {
    id: 'resources',
    number: '04',
    title: 'Learning Resources',
    description:
      'Access structured roadmaps, study materials, notes and curated references for self-paced learning.',
    topics: ['Learning Roadmaps', 'Study Notes', 'Documentation', 'Project Ideas'],
    icon: LibraryBig,
    level: 'All Learning Levels',
  },
];

export function LearnTracksSection() {
  return (
    <ContentColumn className="py-16 sm:py-20">
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-primary font-mono text-xs font-medium uppercase tracking-[0.2em]">
          Learning paths
        </p>
        <h2 className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl">
          Choose what you want to learn
        </h2>
        <p className="text-muted-foreground max-w-2xl leading-7">
          Follow a structured path, strengthen your fundamentals and turn what you learn into
          practical projects.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {tracks.map((track) => {
          const Icon = track.icon;

          return (
            <article
              key={track.id}
              className="border-border bg-card hover:border-primary/50 group rounded-2xl border p-6 transition-colors sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-xl">
                  <Icon className="size-6" />
                </div>
                <span className="text-muted-foreground font-mono text-sm">{track.number}</span>
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight">{track.title}</h3>
              <p className="text-muted-foreground mt-3 text-sm leading-6">{track.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {track.topics.map((topic) => (
                  <span
                    key={topic}
                    className="border-border text-muted-foreground rounded-full border px-3 py-1.5 text-xs"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="border-border mt-7 flex items-center justify-between border-t pt-5">
                <span className="text-muted-foreground text-xs">{track.level}</span>
                <Link
                  href={`/learn/${track.id}` as Route}
                  className="text-primary inline-flex items-center gap-2 text-sm font-medium"
                >
                  Explore path
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </ContentColumn>
  );
}
