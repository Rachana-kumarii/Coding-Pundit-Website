'use client';

import { useEffect, useState } from 'react';

import type { ContestCountdownProps } from './NextContestCard.interface';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export function ContestCountdown({ startsAt, endsAt }: ContestCountdownProps) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const firstTick = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, SECOND);

    return () => {
      window.clearTimeout(firstTick);
      window.clearInterval(timer);
    };
  }, []);

  const remaining = now === null ? null : new Date(startsAt).getTime() - now;

  if (now !== null && remaining !== null && remaining <= 0) {
    return (
      <p className="text-gold font-display text-2xl font-semibold">
        {now < new Date(endsAt).getTime() ? 'Happening now' : 'Just finished'}
      </p>
    );
  }

  const units = [
    { label: 'Days', value: remaining === null ? null : Math.floor(remaining / DAY) },
    { label: 'Hours', value: remaining === null ? null : Math.floor((remaining % DAY) / HOUR) },
    { label: 'Mins', value: remaining === null ? null : Math.floor((remaining % HOUR) / MINUTE) },
    { label: 'Secs', value: remaining === null ? null : Math.floor((remaining % MINUTE) / SECOND) },
  ];

  return (
    <dl className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Time until the contest starts">
      {units.map((unit) => (
        <div key={unit.label} className="rounded-xl bg-white/10 px-2 py-3 text-center sm:w-20">
          <dd className="font-display text-2xl font-semibold tabular-nums sm:text-3xl">
            {unit.value === null ? '--' : String(unit.value).padStart(2, '0')}
          </dd>
          <dt className="text-ink-foreground/65 mt-1 text-xs">{unit.label}</dt>
        </div>
      ))}
    </dl>
  );
}
