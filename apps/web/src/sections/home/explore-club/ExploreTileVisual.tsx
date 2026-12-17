import {
  EXPLORE_CLUB_CALENDAR_DAYS,
  EXPLORE_CLUB_LEARNING_TRACKS,
  EXPLORE_CLUB_PODIUM,
} from './ExploreClubSection.constants';
import type { ExploreTileVisualProps } from './ExploreClubSection.interface';

export function ExploreTileVisual({ kind, memberInitials, memberCount }: ExploreTileVisualProps) {
  if (kind === 'projects') {
    return (
      <svg
        viewBox="0 0 260 120"
        aria-hidden="true"
        className="text-primary h-32 w-full max-w-80 overflow-visible"
        fill="none"
      >
        <path d="M10 90 H250" className="stroke-primary/40" strokeWidth="2.5" />
        <path
          d="M60 90 C 90 90, 90 30, 120 30 H 170 C 200 30, 200 90, 230 90"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          className="transition-[stroke-dashoffset] duration-1000 ease-out group-hover/tile:[stroke-dashoffset:-48]"
        />
        {[30, 60, 230].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="90"
            r="7"
            className="fill-card stroke-primary"
            strokeWidth="2.5"
          />
        ))}
        {[120, 170].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="30"
            r="7"
            className="fill-gold/20 stroke-gold group-hover/tile:fill-gold transition-[fill] duration-700"
            strokeWidth="2.5"
          />
        ))}
        <text x="122" y="14" className="fill-muted-foreground font-mono text-[10px]">
          feature/your-idea
        </text>
        <text x="10" y="114" className="fill-muted-foreground font-mono text-[10px]">
          main
        </text>
      </svg>
    );
  }

  if (kind === 'competitions') {
    return (
      <div aria-hidden="true" className="flex h-28 w-full max-w-56 items-end gap-2">
        {EXPLORE_CLUB_PODIUM.map((step) => (
          <div key={step.id} className="flex h-full flex-1 flex-col justify-end">
            <div
              className={`${step.height} from-primary/80 to-primary/20 flex origin-bottom scale-y-90 items-start justify-center rounded-t-xl bg-gradient-to-b pt-2 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/tile:scale-y-100`}
            >
              <span className="font-display text-primary-foreground text-sm font-semibold">
                {step.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (kind === 'learning') {
    return (
      <div aria-hidden="true" className="flex w-full flex-col gap-2.5">
        {EXPLORE_CLUB_LEARNING_TRACKS.map((track) => (
          <div key={track.id} className="flex items-center gap-3">
            <span className="text-muted-foreground w-8 font-mono text-[0.65rem] uppercase">
              {track.label}
            </span>
            <div className="bg-muted h-1.5 flex-1 overflow-hidden rounded-full">
              <div
                className={`${track.width} from-primary to-gold h-full origin-left scale-x-75 rounded-full bg-gradient-to-r transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover/tile:scale-x-100`}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (kind === 'community') {
    const remaining = memberCount - memberInitials.length;
    return (
      <div aria-hidden="true" className="flex items-center">
        {memberInitials.map((initials) => (
          <span
            key={initials}
            className="border-card from-primary to-primary/70 text-primary-foreground -ml-2.5 flex size-10 items-center justify-center rounded-full border-2 bg-gradient-to-br text-xs font-semibold transition-[margin] duration-500 first:ml-0 group-hover/tile:-ml-1 group-hover/tile:first:ml-0"
          >
            {initials}
          </span>
        ))}
        {remaining > 0 && (
          <span className="border-card bg-secondary text-secondary-foreground -ml-2.5 flex size-10 items-center justify-center rounded-full border-2 text-xs font-semibold transition-[margin] duration-500 group-hover/tile:-ml-1">
            +{remaining}
          </span>
        )}
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="grid w-full max-w-48 grid-cols-7 gap-1.5">
      {EXPLORE_CLUB_CALENDAR_DAYS.map((day) => (
        <span
          key={day.id}
          className={
            day.isMarked
              ? 'bg-primary group-hover/tile:bg-gold aspect-square rounded-[0.3rem] transition-colors duration-500'
              : 'bg-muted aspect-square rounded-[0.3rem]'
          }
        />
      ))}
    </div>
  );
}
