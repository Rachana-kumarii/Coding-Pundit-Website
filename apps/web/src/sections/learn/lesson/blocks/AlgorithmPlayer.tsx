'use client';

import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import { Button, cn } from '@pundit/ui';

import type { AlgorithmPlayerProps } from '../LessonSection.interface';

import { getPlayerFrames } from './get-player-frames';

const FRAME_DURATION = 1100;

export function AlgorithmPlayer({ algorithm, values, target }: AlgorithmPlayerProps) {
  const frames = useMemo(
    () => getPlayerFrames(algorithm, values, target),
    [algorithm, values, target],
  );
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const lastStep = frames.length - 1;
  const isRunning = isPlaying && step < lastStep;
  const frame = frames[step];

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setTimeout(
      () => setStep((current) => Math.min(current + 1, lastStep)),
      FRAME_DURATION,
    );

    return () => window.clearTimeout(timer);
  }, [isRunning, step, lastStep]);

  if (!frame) return null;

  const highest = Math.max(...values);

  function handlePlay() {
    if (isRunning) {
      setIsPlaying(false);
      return;
    }

    setStep(step >= lastStep ? 1 : step + 1);
    setIsPlaying(true);
  }

  function goTo(nextStep: number) {
    setIsPlaying(false);
    setStep(nextStep);
  }

  return (
    <div className="bg-ink text-ink-foreground rounded-2xl p-5 sm:p-6">
      {target !== undefined && (
        <p className="text-gold mb-2 font-mono text-xs">Looking for {target}</p>
      )}
      <div className="flex h-44 items-end justify-center gap-2 sm:gap-3" aria-hidden="true">
        {frame.values.map((value, index) => (
          <div
            key={index}
            className={cn(
              'flex h-full w-full max-w-14 flex-col items-center justify-end gap-2 motion-safe:transition-opacity motion-safe:duration-300',
              frame.faded.includes(index) && 'opacity-30',
            )}
          >
            <div
              className={cn(
                'flex w-full items-start justify-center rounded-t-lg bg-white/15 pt-2 text-sm font-semibold tabular-nums motion-safe:transition-all motion-safe:duration-300',
                frame.active.includes(index) && 'bg-gold text-ink',
                frame.done.includes(index) && 'bg-primary text-primary-foreground',
              )}
              style={{ height: `${30 + (value / highest) * 70}%` }}
            >
              {value}
            </div>
            <span className="text-ink-foreground/60 font-mono text-xs">{index}</span>
          </div>
        ))}
      </div>

      <p className="mt-4 min-h-12 text-center text-sm leading-6" aria-live="polite">
        {frame.note}
      </p>

      <div className="mt-2 flex items-center justify-center gap-2">
        <Button
          type="button"
          variant="light"
          size="icon"
          aria-label="Previous step"
          disabled={step === 0}
          onClick={() => goTo(step - 1)}
        >
          <ChevronLeft />
        </Button>
        <Button type="button" variant="light" className="w-32" onClick={handlePlay}>
          {isRunning ? <Pause /> : step === lastStep ? <RotateCcw /> : <Play />}
          {isRunning ? 'Pause' : step === lastStep ? 'Replay' : 'Play'}
        </Button>
        <Button
          type="button"
          variant="light"
          size="icon"
          aria-label="Next step"
          disabled={step === lastStep}
          onClick={() => goTo(step + 1)}
        >
          <ChevronRight />
        </Button>
      </div>
      <p className="text-ink-foreground/60 mt-3 text-center font-mono text-xs tabular-nums">
        Step {step} of {lastStep}
      </p>
    </div>
  );
}
