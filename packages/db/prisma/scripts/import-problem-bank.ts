import 'dotenv/config';

import { fileURLToPath } from 'node:url';

import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from '../../src/generated/client/client';
import { PROBLEM_BANK_DIRECTORY } from './problem-bank.constants';
import type { BankProblem } from './problem-bank.interface';
import {
  getMarkdownFiles,
  getProblemErrors,
  parseProblems,
  toDifficulty,
} from './problem-bank.parser';

function createSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function importProblems(problems: BankProblem[]): Promise<void> {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  let created = 0;

  try {
    const author = await prisma.user.findFirst({
      where: { isSuperAdmin: true, status: 'ACTIVE' },
    });

    if (!author) throw new Error('No active Super Admin found. Create one first.');

    for (const problem of problems) {
      const slug = createSlug(`${problem.topic}-${problem.difficulty}-${problem.title}`);
      const existing = await prisma.problem.findUnique({ where: { slug } });

      if (existing) continue;

      const tagSlug = createSlug(problem.topic);

      await prisma.problem.create({
        data: {
          title: problem.title,
          slug,
          description: problem.description,
          constraints: problem.constraints || null,
          difficulty: toDifficulty(problem.difficulty),
          status: 'DRAFT',
          createdById: author.id,
          examples: {
            create: {
              input: problem.sample.input,
              output: problem.sample.expectedOutput,
              explanation: problem.explanation || null,
            },
          },
          testCases: {
            create: [problem.sample, ...problem.testCases].map((testCase, order) => ({
              ...testCase,
              order,
            })),
          },
          tags: {
            create: {
              tag: {
                connectOrCreate: {
                  where: { slug: tagSlug },
                  create: { name: problem.topic, slug: tagSlug },
                },
              },
            },
          },
        },
      });
      created += 1;
    }
  } finally {
    await prisma.$disconnect();
  }

  process.stdout.write(
    `Created ${created} drafts, ${problems.length - created} already existed.\n`,
  );
}

async function main(): Promise<void> {
  const directory = fileURLToPath(new URL(PROBLEM_BANK_DIRECTORY, import.meta.url));
  const problems = parseProblems(getMarkdownFiles(directory));
  const ready = problems.filter((problem) => getProblemErrors(problem).length === 0);

  for (const problem of problems) {
    const errors = getProblemErrors(problem);

    if (errors.length > 0) {
      process.stdout.write(`Skipped: ${problem.topic} / ${problem.title}: ${errors.join(', ')}\n`);
    }
  }

  process.stdout.write(`${ready.length} of ${problems.length} problems are ready to import.\n`);

  if (!process.argv.includes('--apply')) {
    process.stdout.write('Nothing was saved. Add --apply to import them as drafts.\n');
    return;
  }

  await importProblems(ready);
}

main().catch((error: unknown) => {
  console.error('Problem bank import failed:', error);
  process.exitCode = 1;
});
