import type { PlayerAlgorithm } from '@/features/learn';

import type { PlayerFrame } from '../LessonSection.interface';

function range(start: number, end: number): number[] {
  return Array.from({ length: Math.max(0, end - start) }, (_, index) => start + index);
}

function createRecorder(initial: number[]) {
  const values = [...initial];
  const frames: PlayerFrame[] = [
    { values: [...values], active: [], done: [], faded: [], note: 'Press play to begin.' },
  ];

  return {
    values,
    frames,
    record(note: string, state: Partial<Omit<PlayerFrame, 'values' | 'note'>> = {}) {
      frames.push({ values: [...values], active: [], done: [], faded: [], ...state, note });
    },
    swap(a: number, b: number) {
      const first = values[a] ?? 0;
      values[a] = values[b] ?? 0;
      values[b] = first;
    },
    finish() {
      frames.push({
        values: [...values],
        active: [],
        done: range(0, values.length),
        faded: [],
        note: 'Sorted.',
      });
      return frames;
    },
  };
}

function linearSearch(input: number[], target: number): PlayerFrame[] {
  const { frames, record } = createRecorder(input);

  for (const [index, value] of input.entries()) {
    const faded = range(0, index);

    if (value === target) {
      record(`${value} is what we want. Found at index ${index}.`, { done: [index], faded });
      return frames;
    }

    record(`Is ${value} equal to ${target}? No, move on.`, { active: [index], faded });
  }

  record(`${target} is not here.`, { faded: range(0, input.length) });
  return frames;
}

function binarySearch(input: number[], target: number): PlayerFrame[] {
  const { frames, record } = createRecorder(input);
  let low = 0;
  let high = input.length - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const value = input[middle] ?? 0;
    const faded = [...range(0, low), ...range(high + 1, input.length)];

    if (value === target) {
      record(`The middle is ${value}. Found at index ${middle}.`, { done: [middle], faded });
      return frames;
    }

    if (value < target) {
      record(`The middle is ${value}. Too small, drop the left half.`, { active: [middle], faded });
      low = middle + 1;
    } else {
      record(`The middle is ${value}. Too big, drop the right half.`, { active: [middle], faded });
      high = middle - 1;
    }
  }

  record(`${target} is not here.`, { faded: range(0, input.length) });
  return frames;
}

function bubbleSort(input: number[]): PlayerFrame[] {
  const { values, record, swap, finish } = createRecorder(input);

  for (let end = values.length - 1; end > 0; end -= 1) {
    const done = range(end + 1, values.length);
    let swapped = false;

    for (let index = 0; index < end; index += 1) {
      const left = values[index] ?? 0;
      const right = values[index + 1] ?? 0;
      const active = [index, index + 1];

      if (left > right) {
        swap(index, index + 1);
        swapped = true;
        record(`${left} is bigger than ${right}. Swap them.`, { active, done });
      } else {
        record(`${left} and ${right} are in order. Leave them.`, { active, done });
      }
    }

    if (!swapped) break;
  }

  return finish();
}

function selectionSort(input: number[]): PlayerFrame[] {
  const { values, record, swap, finish } = createRecorder(input);

  for (let start = 0; start < values.length - 1; start += 1) {
    const done = range(0, start);
    let smallest = start;

    for (let index = start + 1; index < values.length; index += 1) {
      if ((values[index] ?? 0) < (values[smallest] ?? 0)) smallest = index;
    }

    const value = values[smallest] ?? 0;
    record(`${value} is the smallest of what is left.`, { active: [smallest], done });

    if (smallest !== start) {
      swap(start, smallest);
      record(`Swap ${value} into position ${start}.`, { active: [start, smallest], done });
    }
  }

  return finish();
}

function insertionSort(input: number[]): PlayerFrame[] {
  const { values, record, swap, finish } = createRecorder(input);

  for (let index = 1; index < values.length; index += 1) {
    const value = values[index] ?? 0;
    let position = index;

    record(`Pick up ${value}.`, { active: [position] });

    while (position > 0 && (values[position - 1] ?? 0) > value) {
      const neighbour = values[position - 1] ?? 0;
      swap(position, position - 1);
      position -= 1;
      record(`${neighbour} is bigger, so slide ${value} left.`, { active: [position] });
    }

    record(`${value} is in place for now.`, { done: [position] });
  }

  return finish();
}

export function getPlayerFrames(
  algorithm: PlayerAlgorithm,
  values: number[],
  target = 0,
): PlayerFrame[] {
  switch (algorithm) {
    case 'linear-search':
      return linearSearch(values, target);
    case 'binary-search':
      return binarySearch(values, target);
    case 'bubble-sort':
      return bubbleSort(values);
    case 'selection-sort':
      return selectionSort(values);
    case 'insertion-sort':
      return insertionSort(values);
  }
}
