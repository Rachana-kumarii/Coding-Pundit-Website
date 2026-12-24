import { ArrowRight, Clock3, RotateCcw, Trophy, Users } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn } from '@pundit/ui';

import { ContentColumn } from '@/components';
import { DifficultyBadge, getDailyChallenge, getTopSolvers } from '@/features/problems';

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

function formatSolveTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

export async function DailyChallengeSection() {
  const challenge = await getDailyChallenge();
  const topSolvers = (await getTopSolvers()).slice(0, 5);
  const resetLabel = formatResetTime(challenge.resetsAt);

  return (
    <section aria-labelledby="daily-challenge-heading" className="relative py-16 sm:py-20">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />

      <ContentColumn>
        <article className="border-border bg-card/80 hover:border-primary/25 relative min-w-0 overflow-hidden rounded-3xl border shadow-xl backdrop-blur transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-2xl motion-reduce:transition-none">
          <div className="bg-primary absolute inset-y-0 left-0 w-1" />

          <div className="grid min-w-0 gap-8 p-5 sm:p-8 xl:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] xl:gap-10">
            <div className="min-w-0 xl:row-span-2">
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

            <div className="border-border min-w-0 border-t pt-6 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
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
            </div>

            <aside
              aria-labelledby="top-solvers-heading"
              className="border-border min-w-0 border-t pt-6 xl:col-start-2 xl:row-start-2"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <Trophy aria-hidden="true" className="text-primary size-4 shrink-0" />
                  <h3 id="top-solvers-heading" className="text-foreground text-sm font-semibold">
                    Today&apos;s Top Solvers
                  </h3>
                </div>
                <Link
                  href="/practice"
                  className="text-primary inline-flex shrink-0 items-center gap-1 text-xs font-medium hover:underline"
                >
                  View all solvers <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>

              {topSolvers.length === 0 ? (
                <p className="border-border bg-background/60 text-muted-foreground mt-4 rounded-2xl border px-4 py-6 text-center text-sm">
                  No one has solved today&apos;s question yet. Be the first!
                </p>
              ) : (
                <ol className="mt-4 space-y-2">
                  {topSolvers.map((solver) => (
                    <li
                      key={solver.id}
                      className="border-border bg-background/60 grid min-w-0 grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border px-3 py-2.5"
                    >
                      <span className="text-muted-foreground font-mono text-xs tabular-nums">
                        #{solver.rank}
                      </span>
                      <span className="text-foreground min-w-0 truncate text-sm font-medium">
                        {solver.fullName}
                      </span>
                      <span className="flex items-center gap-2">
                        <time
                          className="text-muted-foreground font-mono text-xs tabular-nums"
                          dateTime={`PT${solver.timeTakenSeconds}S`}
                        >
                          {formatSolveTime(solver.timeTakenSeconds)}
                        </time>
                        <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                          {solver.status.toLowerCase()}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </aside>
          </div>
        </article>
      </ContentColumn>
    </section>
  );
}
