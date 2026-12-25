import {
  LINE_SEPARATOR,
  NO_INPUT_TEXT,
  NOTATION_CHARACTERS,
  PLAIN_OUTPUT,
  TEXT_BETWEEN_VALUES,
} from './problem-bank.constants';
import type { BankTestCase } from './problem-bank.interface';

const CODE_SPAN = /`([^`]*)`/g;

export function splitTableRow(row: string): string[] {
  return row
    .trim()
    .replace(/^\||\|$/g, '')
    .split(/(?<!\\)\|/)
    .map((cell) => cell.replaceAll('\\|', '|').trim());
}

function readCodeSpans(cell: string, sample: string): string | null {
  const values = [...cell.matchAll(CODE_SPAN)].map((match) => match[1] ?? '');
  const isDataOnly = TEXT_BETWEEN_VALUES.test(cell.replace(CODE_SPAN, ' '));

  if (values.length === 0 || !isDataOnly) return null;

  if (!sample.includes('\n')) return values.length === 1 ? (values[0] ?? '').trimEnd() : null;

  return values.join('\n').replace(LINE_SEPARATOR, '\n').trimEnd();
}

function usesSampleNotation(value: string, sample: string): boolean {
  return NOTATION_CHARACTERS.every(
    (character) => !value.includes(character) || sample.includes(character),
  );
}

function readInput(cell: string, sample: string): string | null {
  if (cell.replaceAll('`', '') === NO_INPUT_TEXT) return '';

  const value = readCodeSpans(cell, sample);

  return value !== null && usesSampleNotation(value, sample) ? value : null;
}

function readOutput(cell: string, sample: string): string | null {
  const value = readCodeSpans(cell, sample) ?? (PLAIN_OUTPUT.test(cell) ? cell : null);

  if (value === null) return null;

  const lines = sample.includes('\n') ? value.replace(/;\s*/g, '\n') : value;

  return usesSampleNotation(lines, sample) ? lines : null;
}

export function parseTestCases(
  table: string,
  sample: BankTestCase,
): { testCases: BankTestCase[]; unreadableTestCount: number } {
  const [header, , ...rows] = table.split('\n').filter((line) => line.trim().startsWith('|'));
  const headers = splitTableRow(header ?? '').map((cell) => cell.toLowerCase());
  const inputIndex = headers.findIndex((cell) => cell.startsWith('input'));
  const outputIndex = headers.findIndex((cell) => cell === 'expected output');
  const testCases: BankTestCase[] = [];
  let unreadableTestCount = 0;

  for (const row of rows) {
    const cells = splitTableRow(row);
    const input = readInput(cells[inputIndex] ?? '', sample.input);
    const expectedOutput = readOutput(cells[outputIndex] ?? '', sample.expectedOutput);

    if (input === null || expectedOutput === null) {
      unreadableTestCount += 1;
    } else if (input !== sample.input) {
      testCases.push({ input, expectedOutput, isHidden: true });
    }
  }

  return { testCases, unreadableTestCount };
}
