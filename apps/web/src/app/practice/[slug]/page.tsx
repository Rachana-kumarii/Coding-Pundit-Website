import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { ContentColumn } from '@/components';
import { getProblemBySlug } from '@/features/problems';
import { ProblemEditor } from '@/sections/practice/problem-editor/ProblemEditor';
import { ProblemStatementSection } from '@/sections/practice/problem-statement';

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
    <ContentColumn className="max-w-[90rem] py-8">
      <Link
        href="/practice"
        className="text-muted-foreground hover:text-foreground mb-5 inline-flex items-center gap-2 text-sm font-medium"
      >
        <ArrowLeft className="size-4" />
        Back to practice
      </Link>

      <div className="grid items-start gap-6 lg:grid-cols-2 [&>section]:mt-0">
        <ProblemStatementSection problem={problem} />
        <ProblemEditor
          problemId={problem.id}
          timeLimitMs={problem.timeLimitMs}
          memoryLimitKB={problem.memoryLimitKB}
        />
      </div>
    </ContentColumn>
  );
}
