import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { ContentColumn } from '@/components';
import { getProblemBySlug } from '@/features/problems';
import { ProblemEditor } from '@/sections/practice/problem-editor/ProblemEditor';

interface ProblemDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProblemDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const problem = await getProblemBySlug(slug);

  return problem
    ? {
        title: problem.title,
        description: problem.description.slice(0, 160),
      }
    : { title: 'Problem not found' };
}

export default async function ProblemDetailPage({ params }: ProblemDetailPageProps) {
  const { slug } = await params;
  const problem = await getProblemBySlug(slug);

  if (!problem) notFound();

  return (
    <ContentColumn className="py-10 sm:py-14">
      <Link
        href="/practice"
        className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2 text-sm font-medium"
      >
        <ArrowLeft className="size-4" />
        Back to practice
      </Link>

      <article className="border-border bg-card mx-auto max-w-4xl rounded-2xl border p-6 sm:p-10">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="bg-primary/10 text-primary rounded-md px-2.5 py-1 text-xs font-semibold">
            {problem.difficulty}
          </span>
          {problem.tags.map(({ tag }) => (
            <span
              key={tag.id}
              className="bg-muted text-muted-foreground rounded-md px-2.5 py-1 text-xs"
            >
              {tag.name}
            </span>
          ))}
        </div>

        <h1 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
          {problem.title}
        </h1>

        <section className="mt-8">
          <h2 className="text-foreground text-lg font-semibold">Problem description</h2>
          <p className="text-muted-foreground mt-3 whitespace-pre-wrap text-sm leading-7">
            {problem.description}
          </p>
        </section>

        {problem.constraints && (
          <section className="mt-8">
            <h2 className="text-foreground text-lg font-semibold">Constraints</h2>
            <p className="text-muted-foreground mt-3 whitespace-pre-wrap text-sm leading-7">
              {problem.constraints}
            </p>
          </section>
        )}

        <section className="mt-8">
          <h2 className="text-foreground text-lg font-semibold">Examples</h2>
          <div className="mt-4 space-y-4">
            {problem.examples.map((example, index) => (
              <div key={example.id} className="border-border bg-background rounded-xl border p-4">
                <h3 className="text-foreground text-sm font-semibold">Example {index + 1}</h3>
                <div className="mt-3 space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Input</p>
                    <pre className="bg-muted overflow-x-auto rounded-lg p-3">{example.input}</pre>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Output</p>
                    <pre className="bg-muted overflow-x-auto rounded-lg p-3">{example.output}</pre>
                  </div>
                  {example.explanation && (
                    <div>
                      <p className="text-muted-foreground mb-1">Explanation</p>
                      <p className="text-muted-foreground leading-6">{example.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>

      <ProblemEditor
        problemId={problem.id}
        timeLimitMs={problem.timeLimitMs}
        memoryLimitKB={problem.memoryLimitKB}
      />
    </ContentColumn>
  );
}
