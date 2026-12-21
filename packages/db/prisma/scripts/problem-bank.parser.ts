import fs from 'node:fs';
import path from 'node:path';

import {
  MIN_READABLE_TEST_CASES,
  NO_INPUT_TEXT,
  PROBLEM_DIFFICULTIES,
  PROBLEM_HEADING,
} from './problem-bank.constants';
import type { BankProblem } from './problem-bank.interface';
import { parseTestCases } from './test-case.parser';

export function getMarkdownFiles(directory: string): string[] {
  return fs
    .readdirSync(directory, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && /^(?:easy|medium|hard)\.md$/i.test(entry.name))
    .map((entry) => path.join(entry.parentPath, entry.name))
    .sort();
}

function extractSection(content: string, heading: string): string {
  const pattern = new RegExp(
    `^### ${heading}[ \\t]*\\n([\\s\\S]*?)(?=^#{2,3} |(?![\\s\\S]))`,
    'im',
  );

  return content.match(pattern)?.[1]?.trim() ?? '';
}

function removeCodeFence(value: string): string {
  return value.match(/```\w*\n([\s\S]*?)\n?```/)?.[1]?.trimEnd() ?? value;
}

function toTopicName(directory: string): string {
  return directory
    .replace(/^\d+-/, '')
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function parseProblem(title: string, content: string, file: string): BankProblem {
  const sampleInput = removeCodeFence(extractSection(content, 'Sample Input'));
  const inputFormat = extractSection(content, 'Input Format');
  const outputFormat = extractSection(content, 'Output Format');
  const sample = {
    input: sampleInput === NO_INPUT_TEXT ? '' : sampleInput,
    expectedOutput: removeCodeFence(extractSection(content, 'Sample Output')),
    isHidden: false,
  };

  return {
    title,
    topic: toTopicName(path.basename(path.dirname(file))),
    difficulty: path.basename(file, '.md').toUpperCase(),
    description: [
      extractSection(content, 'Problem Statement'),
      inputFormat && `Input Format:\n${inputFormat}`,
      outputFormat && `Output Format:\n${outputFormat}`,
    ]
      .filter(Boolean)
      .join('\n\n'),
    constraints: extractSection(content, 'Constraints'),
    explanation: extractSection(content, 'Explanation'),
    sample,
    ...parseTestCases(extractSection(content, 'Test Cases'), sample),
  };
}

export function parseProblems(files: string[]): BankProblem[] {
  return files.flatMap((file) => {
    const content = fs
      .readFileSync(file, 'utf8')
      .replace(/[\u00A0\u2007\u202F]/g, ' ')
      .replace(/\r\n/g, '\n');
    const headings = [...content.matchAll(PROBLEM_HEADING)];

    return headings.map((heading, index) =>
      parseProblem(
        heading[1]?.trim() ?? '',
        content.slice(heading.index, headings[index + 1]?.index),
        file,
      ),
    );
  });
}

export function toDifficulty(value: string) {
  return PROBLEM_DIFFICULTIES.find((difficulty) => difficulty === value);
}

export function getProblemErrors(problem: BankProblem): string[] {
  return [
    !problem.title && 'title is missing',
    !problem.description && 'description is missing',
    !toDifficulty(problem.difficulty) && `unknown difficulty ${problem.difficulty}`,
    !problem.sample.expectedOutput && 'sample output is missing',
    problem.unreadableTestCount > 0 &&
      problem.testCases.length < MIN_READABLE_TEST_CASES &&
      `only ${problem.testCases.length} readable test cases, ${problem.unreadableTestCount} need rewriting`,
  ].filter((error): error is string => Boolean(error));
}
