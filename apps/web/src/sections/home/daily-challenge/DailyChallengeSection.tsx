import { ArrowRight, Clock3, RotateCcw, Users } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { DifficultyBadge, getDailyChallenge, getTopSolvers } from '@/features/problems';

import { TOP_SOLVERS_LIMIT } from './DailyChallengeSection.constants';
import { TopSolvers } from './TopSolvers';

function formatResetTime(resetsAt: string) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(resetsAt));
}

export async function DailyChallengeSection() {
  const [challenge, topSolvers] = await Promise.all([getDailyChallenge(), getTopSolvers()]);
  const resetLabel = formatResetTime(challenge.resetsAt);

  return (
    <section aria-labelledby="daily-challenge-heading" className="relative py-16 sm:py-20">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />

      <ContentColumn>
        <article className="border-border bg-card/80 hover:border-primary/25 relative min-w-0 overflow-hidden rounded-3xl border shadow-xl backdrop-blur transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-2xl motion-reduce:transition-none">
          <div className="bg-primary absolute inset-y-0 left-0 w-1" />

          <div className="grid min-w-0 gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-10">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-primary font-mono text-xs font-medium uppercase tracking-[0.2em]">
                  Question of the Day
                </p>
                <span className="text-muted-foreground font-mono text-xs">#{challenge.number}</span>
                <DifficultyBadge difficulty={challenge.difficulty} />
              </div>

              <h2
                id="daily-challenge-heading"
                className="text-foreground font-display mt-4 break-words text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
              >
                {challenge.title}
              </h2>

              <p className="text-muted-foreground mt-4 max-w-2xl text-pretty leading-7">
                {challenge.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {challenge.topics.map((topic) => (
                  <span
                    key={topic}
                    className="border-border bg-background/70 text-muted-foreground rounded-full border px-3 py-1 text-xs"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="border-border bg-background/70 text-muted-foreground inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-sm">
                  <Clock3 className="text-primary size-4 shrink-0" />
                  {challenge.estimatedMinutes} min estimated
                </span>
                <span className="border-primary/20 bg-primary/5 inline-flex min-h-11 min-w-0 items-center gap-3 rounded-xl border px-3 py-2">
                  <span className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-full">
                    <Users className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <strong className="text-foreground block font-mono text-lg font-semibold tabular-nums leading-5">
                      {challenge.solvedCount}
                    </strong>
                    <span className="text-muted-foreground text-xs">
                      {challenge.solvedCount === 1 ? 'user' : 'users'} solved today
                    </span>
                  </span>
                </span>
              </div>
            </div>

            <div className="border-border min-w-0 border-t pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="border-border bg-background/60 flex min-w-0 items-start gap-3 rounded-2xl border p-4">
                <span className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-full">
                  <RotateCcw className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="text-muted-foreground block text-xs font-medium uppercase tracking-wide">
                    Next reset · IST
                  </span>
                  <time
                    dateTime={challenge.resetsAt}
                    className="text-foreground mt-1 block break-words text-sm font-semibold"
                  >
                    {resetLabel}
                  </time>
                </span>
              </div>

              <Link
                href={`/practice/${challenge.slug}`}
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'group mt-4 flex w-full min-w-0 justify-center whitespace-normal rounded-full px-4 text-center sm:px-5',
                )}
              >
                <span>Solve Today&apos;s Question</span>
                <ArrowRight className="shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>

              <TopSolvers solvers={topSolvers.slice(0, TOP_SOLVERS_LIMIT)} />
            </div>
          </div>
        </article>
      </ContentColumn>
    </section>
  );
}
