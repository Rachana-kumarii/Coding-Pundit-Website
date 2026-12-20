import 'dotenv/config';

import fs from 'node:fs';
import path from 'node:path';

import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../src/generated/client/client';

interface TestCase {
  input: string;
  expectedOutput: string;
  type?: string;
}

interface Problem {
  title: string;
  topic: string;
  difficulty: string;
  description: string;
  constraints: string;
  sampleInput: string;
  sampleOutput: string;
  sampleExplanation: string;
  sampleInputStatus: string;
  sampleOutputStatus: string;
  testCases: TestCase[];
  testCaseStatus: string;
}

const problemBankPath = path.resolve(process.cwd(), '../../docs/problem-bank');

function getMarkdownFiles(directory: string): string[] {
  const files: string[] = [];

  for (const entry of fs.readdirSync(directory, {
    withFileTypes: true,
  })) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...getMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(fullPath);
    }
  }

  return files;
}

function extractSection(content: string, heading: string): string {
  const normalizedContent = content.replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/\r\n/g, '\n');

  const escapedHeading = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const regex = new RegExp(
    `^###\\s+${escapedHeading}[ \\t]*\\n([\\s\\S]*?)(?=^###\\s+|^##\\s+|(?![\\s\\S]))`,
    'im',
  );

  return normalizedContent.match(regex)?.[1]?.trim() ?? '';
}

/**
 * Splits a Markdown table row into cells.
 * Removes the optional starting and ending pipe characters.
 */
function parseTableCells(line: string): string[] {
  let normalizedLine = line.trim();

  if (normalizedLine.startsWith('|')) {
    normalizedLine = normalizedLine.slice(1);
  }

  if (normalizedLine.endsWith('|')) {
    normalizedLine = normalizedLine.slice(0, -1);
  }

  return normalizedLine.split('|').map((cell) =>
    cell
      .trim()
      .replace(/^`([\s\S]*)`$/, '$1')
      .trim(),
  );
}

function parseTestCases(content: string): TestCase[] {
  const section = extractSection(content, 'Test Cases');

  if (!section) {
    return [];
  }

  const normalizedSection = section.replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/\r\n/g, '\n');

  const lines = normalizedSection.split('\n');

  const headerIndex = lines.findIndex((line) => {
    return line.includes('|') && /input/i.test(line) && /output/i.test(line);
  });

  if (headerIndex === -1) {
    return [];
  }

  const headerLine = lines[headerIndex];

  if (!headerLine) {
    return [];
  }

  // IMPORTANT: Parse header using the same logic as data rows.
  const headers = parseTableCells(headerLine).map((header) => header.toLowerCase());

  const inputIndex = headers.findIndex((header) => /input/i.test(header));

  const outputIndex = headers.findIndex((header) => /expected output|output/i.test(header));

  const typeIndex = headers.findIndex((header) => /type|visibility/i.test(header));

  if (inputIndex === -1 || outputIndex === -1) {
    return [];
  }

  const testCases: TestCase[] = [];

  for (const line of lines.slice(headerIndex + 1)) {
    const trimmedLine = line.trim();

    if (!trimmedLine.startsWith('|')) {
      continue;
    }

    // Skip Markdown separator rows.
    if (/^\|[\s:|-]+\|?$/.test(trimmedLine)) {
      continue;
    }

    const cells = parseTableCells(trimmedLine);

    const input = cells[inputIndex];
    const expectedOutput = cells[outputIndex];

    if (input === undefined || expectedOutput === undefined || !input || !expectedOutput) {
      continue;
    }

    testCases.push({
      input,
      expectedOutput,
      type: typeIndex >= 0 ? cells[typeIndex] : undefined,
    });
  }

  return testCases;
}

function createSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getDifficulty(difficulty: string): 'EASY' | 'MEDIUM' | 'HARD' | null {
  const normalized = difficulty.trim().toUpperCase();

  if (normalized === 'EASY') return 'EASY';
  if (normalized === 'MEDIUM') return 'MEDIUM';
  if (normalized === 'HARD') return 'HARD';

  return null;
}

function parseProblems(files: string[]): Problem[] {
  const problems: Problem[] = [];

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');

    const topic = path.basename(path.dirname(file));

    const problemRegex = /^##\s+Problem\s+\d+\s*:\s*(.+)$/gim;

    const matches = [...content.matchAll(problemRegex)];

    for (let i = 0; i < matches.length; i++) {
      const match = matches[i];

      if (!match || match.index === undefined) {
        continue;
      }

      const start = match.index;

      const end =
        i + 1 < matches.length ? (matches[i + 1]?.index ?? content.length) : content.length;

      const problemContent = content.slice(start, end);

      const title = match[1]?.trim() ?? '';

      const difficulty = path.basename(file, '.md').toUpperCase();

      const statement = extractSection(problemContent, 'Problem Statement');

      const inputFormat = extractSection(problemContent, 'Input Format');

      const outputFormat = extractSection(problemContent, 'Output Format');

      const constraints = extractSection(problemContent, 'Constraints');

      const sampleInput = extractSection(problemContent, 'Sample Input');

      const sampleOutput = extractSection(problemContent, 'Sample Output');

      const sampleExplanation = extractSection(problemContent, 'Explanation');

      const testCases = parseTestCases(problemContent);

      problems.push({
        title,
        topic,
        difficulty,
        description: [
          statement,
          inputFormat ? `Input Format:\n${inputFormat}` : '',
          outputFormat ? `Output Format:\n${outputFormat}` : '',
        ]
          .filter(Boolean)
          .join('\n\n'),
        constraints,
        sampleInput,
        sampleOutput,
        sampleExplanation,
        sampleInputStatus: sampleInput ? 'Present' : 'Missing',
        sampleOutputStatus: sampleOutput ? 'Present' : 'Missing',
        testCases,
        testCaseStatus: testCases.length > 0 ? 'Parsed successfully' : 'Parsing failed',
      });
    }
  }

  return problems;
}

function getValidationErrors(problem: Problem): string[] {
  const errors: string[] = [];

  if (!problem.title.trim()) {
    errors.push('Title is missing');
  }

  if (!problem.description.trim()) {
    errors.push('Description is missing');
  }

  if (!getDifficulty(problem.difficulty)) {
    errors.push(`Invalid difficulty: ${problem.difficulty}`);
  }

  if (!problem.topic.trim() || problem.topic === 'Not specified') {
    errors.push(`Invalid topic: ${problem.topic}`);
  }

  if (!problem.sampleInput.trim()) {
    errors.push('Sample input is missing');
  }

  if (!problem.sampleOutput.trim()) {
    errors.push('Sample output is missing');
  }

  if (problem.testCaseStatus !== 'Parsed successfully') {
    errors.push('Test cases could not be parsed');
  }

  if (problem.testCases.length === 0) {
    errors.push('No test cases found');
  }

  return errors;
}

function isValidProblem(problem: Problem): boolean {
  return getValidationErrors(problem).length === 0;
}

async function importProblems(problems: Problem[]): Promise<void> {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required');
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    }),
  });

  let created = 0;
  let skipped = 0;

  try {
    const author = await prisma.user.findFirst({
      where: {
        isSuperAdmin: true,
        status: 'ACTIVE',
      },
    });

    if (!author) {
      throw new Error('No ACTIVE Super Admin found. Create and promote a local admin first.');
    }

    for (const problem of problems) {
      const difficulty = getDifficulty(problem.difficulty);

      if (!difficulty) {
        skipped++;
        continue;
      }

      const slug = createSlug(`${problem.topic}-${difficulty}-${problem.title}`);

      const existing = await prisma.problem.findUnique({
        where: { slug },
      });

      if (existing) {
        skipped++;
        console.log(`Skipped existing problem: ${problem.title}`);
        continue;
      }

      const tagConnections: {
        tag: {
          connect: {
            id: string;
          };
        };
      }[] = [];

      const tagName = problem.topic;
      const tagSlug = createSlug(tagName);

      const tag = await prisma.tag.upsert({
        where: { slug: tagSlug },
        update: {},
        create: {
          name: tagName,
          slug: tagSlug,
        },
      });

      tagConnections.push({
        tag: {
          connect: { id: tag.id },
        },
      });

      await prisma.problem.create({
        data: {
          title: problem.title,
          slug,
          description: problem.description,
          constraints: problem.constraints || null,
          difficulty,
          status: 'DRAFT',
          publishedAt: null,
          createdById: author.id,

          examples: {
            create: [
              {
                input: problem.sampleInput,
                output: problem.sampleOutput,
                explanation: problem.sampleExplanation || null,
                order: 0,
              },
            ],
          },

          testCases: {
            create: problem.testCases.map((testCase, index) => ({
              input: testCase.input,
              expectedOutput: testCase.expectedOutput,
              order: index,
            })),
          },

          tags: {
            create: tagConnections,
          },
        },
      });

      created++;
      console.log(`Imported: ${problem.title}`);
    }

    console.log('\n========== IMPORT SUMMARY ==========');
    console.log('Created:', created);
    console.log('Skipped:', skipped);
  } finally {
    await prisma.$disconnect();
  }
}

async function main(): Promise<void> {
  console.log('Problem Bank Importer');
  console.log('Source folder:', problemBankPath);

  if (!fs.existsSync(problemBankPath)) {
    throw new Error('Problem bank folder not found!');
  }

  console.log('Problem bank folder found successfully!');

  const markdownFiles = getMarkdownFiles(problemBankPath);
  const problems = parseProblems(markdownFiles);

  const successful = problems.filter((problem) => problem.testCaseStatus === 'Parsed successfully');

  const parsingIssues = problems.filter(
    (problem) => problem.testCaseStatus !== 'Parsed successfully',
  );

  const missingSampleInput = problems.filter((problem) => !problem.sampleInput.trim());

  const missingSampleOutput = problems.filter((problem) => !problem.sampleOutput.trim());

  console.log('\n========== VALIDATION SUMMARY ==========');
  console.log('Markdown files:', markdownFiles.length);
  console.log('Total problems:', problems.length);

  console.log('\nSample Validation:');

  console.log('Sample Input present:', problems.length - missingSampleInput.length);

  console.log('Sample Input missing:', missingSampleInput.length);

  console.log('Sample Output present:', problems.length - missingSampleOutput.length);

  console.log('Sample Output missing:', missingSampleOutput.length);

  console.log('\nTest Case Parsing:');
  console.log('Successfully parsed:', successful.length);
  console.log('Parsing issues:', parsingIssues.length);

  if (parsingIssues.length > 0) {
    console.log('\nProblems needing review:');

    for (const problem of parsingIssues) {
      console.log(`${problem.title} | ${problem.testCaseStatus}`);
    }
  }

  console.log('\nFirst 5 problems:');

  for (const problem of problems.slice(0, 5)) {
    console.log('-------------------------');
    console.log('Title:', problem.title);
    console.log('Difficulty:', problem.difficulty);
    console.log('Sample Input:', problem.sampleInputStatus);
    console.log('Sample Output:', problem.sampleOutputStatus);
    console.log('Test Cases:', problem.testCases.length);
    console.log('Test Case Status:', problem.testCaseStatus);
  }

  const invalidProblems = problems.filter((problem) => !isValidProblem(problem));

  const validProblems = problems.filter(isValidProblem);

  console.log('\n========== INVALID PROBLEM DETAILS ==========');

  for (const problem of invalidProblems) {
    console.log('\nTitle:', problem.title);
    console.log('Topic:', problem.topic);
    console.log('Reasons:', getValidationErrors(problem).join(', '));
  }

  console.log('\n========== DRY RUN ==========');
  console.log('No database changes have been made.');
  console.log('Valid problems:', validProblems.length);
  console.log('Invalid problems:', invalidProblems.length);
  console.log('Total problems:', problems.length);

  if (!process.argv.includes('--apply')) {
    console.log('\nTo perform the actual import, use --apply.');
    return;
  }

  if (invalidProblems.length > 0) {
    throw new Error(`Import cancelled: ${invalidProblems.length} invalid problems found.`);
  }

  await importProblems(validProblems);
}

main().catch((error: unknown) => {
  console.error('Problem bank import failed:', error);
  process.exitCode = 1;
});
