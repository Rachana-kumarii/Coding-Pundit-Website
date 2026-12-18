import { cn } from '@pundit/ui';

const WIDTH = 480;
const HEIGHT = 260;
const PLOT_WIDTH = 380;
const PLOT_HEIGHT = 220;
const TOP = 16;
const MAX_INPUT = 16;
const MAX_STEPS = 40;

const CURVES = [
  { label: 'O(n²)', tone: 'slow', steps: (n: number) => n * n },
  { label: 'O(n log n)', tone: 'fine', steps: (n: number) => n * Math.log2(n) },
  { label: 'O(n)', tone: 'fine', steps: (n: number) => n },
  { label: 'O(log n)', tone: 'fast', steps: (n: number) => Math.log2(n) },
  { label: 'O(1)', tone: 'fast', steps: () => 1 },
] as const;

const STROKES = {
  slow: 'stroke-destructive',
  fine: 'stroke-gold',
  fast: 'stroke-primary',
};

const toX = (n: number) => ((n - 1) / (MAX_INPUT - 1)) * PLOT_WIDTH;
const toY = (steps: number) => TOP + PLOT_HEIGHT - (steps / MAX_STEPS) * PLOT_HEIGHT;

function getPoints(steps: (n: number) => number) {
  return Array.from({ length: (MAX_INPUT - 1) * 10 + 1 }, (_, index) => 1 + index / 10)
    .map((n) => ({ n, steps: steps(n) }))
    .filter((point) => point.steps <= MAX_STEPS);
}

export function GrowthChart() {
  return (
    <figure className="border-border rounded-2xl border p-4 sm:p-5">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="As the input grows, O(n²) shoots up, O(n log n) and O(n) climb steadily, and O(log n) and O(1) stay almost flat."
        className="mx-auto w-full max-w-2xl"
      >
        <line
          x1={0}
          x2={PLOT_WIDTH}
          y1={TOP + PLOT_HEIGHT}
          y2={TOP + PLOT_HEIGHT}
          className="stroke-border"
        />
        {CURVES.map((curve) => {
          const points = getPoints(curve.steps);
          const end = points.at(-1);

          if (!end) return null;

          return (
            <g key={curve.label}>
              <polyline
                points={points.map((point) => `${toX(point.n)},${toY(point.steps)}`).join(' ')}
                fill="none"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={cn(STROKES[curve.tone])}
              />
              <text
                x={toX(end.n) + 8}
                y={toY(end.steps) + 4}
                className="fill-foreground text-[13px] font-medium"
              >
                {curve.label}
              </text>
            </g>
          );
        })}
        <text x={0} y={HEIGHT - 6} className="fill-muted-foreground text-[12px]">
          Small input
        </text>
        <text
          x={PLOT_WIDTH}
          y={HEIGHT - 6}
          textAnchor="end"
          className="fill-muted-foreground text-[12px]"
        >
          Bigger input →
        </text>
      </svg>
      <figcaption className="text-muted-foreground mt-2 text-center text-xs">
        Higher means more steps. Flatter is better.
      </figcaption>
    </figure>
  );
}
