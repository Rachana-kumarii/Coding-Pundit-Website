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
    <article className="flex flex-col gap-4 rounded-2xl border border-[#DCE5DD] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6">
      {/* Platform and Difficulty */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium text-[#64756D]">{contest.platform}</span>

        <span className="rounded-full bg-[#F2B632]/20 px-3 py-1 text-xs font-bold text-[#624A0A]">
          {contest.difficulty}
        </span>
      </div>

      {/* Contest Details */}
      <div>
        <h3 className="text-xl font-bold text-[#123D2D]">{contest.title}</h3>

        <p className="mt-2 text-sm leading-relaxed text-[#64756D]">{contest.description}</p>
      </div>

      {/* Date and Action */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EBE6] pt-4">
        <div>
          <p className="text-sm font-semibold text-[#243B32]">{startDate}</p>

          <p className="mt-1 text-xs text-[#64756D]">{contest.duration}</p>
        </div>

        {contest.registrationUrl ? (
          <a
            href={contest.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#123D2D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B2B1E]"
          >
            View Details
          </a>
        ) : (
          <span className="text-sm font-medium text-[#64756D]">Details coming soon</span>
        )}
      </div>
    </article>
  );
}
