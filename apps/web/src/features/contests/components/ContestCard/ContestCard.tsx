import type { Contest } from '../../interfaces/contest.interface';

interface ContestCardProps {
  contest: Contest;
}

export function ContestCard({ contest }: ContestCardProps) {
  const startDate = new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(contest.startsAt));

  return (
    <article className="border-border bg-card flex flex-col gap-4 rounded-2xl border p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-muted-foreground text-sm font-medium">{contest.platform}</span>

        <span className="bg-gold/20 text-foreground rounded-full px-3 py-1 text-xs font-bold">
          {contest.difficulty}
        </span>
      </div>

      <div>
        <h3 className="text-foreground text-xl font-bold">{contest.title}</h3>

        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{contest.description}</p>
      </div>

      <div className="border-border mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <div>
          <p className="text-foreground text-sm font-semibold">{startDate}</p>

          <p className="text-muted-foreground mt-1 text-xs">{contest.duration}</p>
        </div>

        {contest.registrationUrl ? (
          <a
            href={contest.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground rounded-lg px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
          >
            View Details
          </a>
        ) : (
          <span className="text-muted-foreground text-sm font-medium">Details coming soon</span>
        )}
      </div>
    </article>
  );
}
