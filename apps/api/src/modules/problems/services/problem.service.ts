import type {
  CreateProblemInput,
  ProblemAdminListQuery,
  ProblemListQuery,
  UpdateProblemInput,
} from '@pundit/contracts';

import {
  ConflictError,
  DATABASE_ERROR_CODES,
  hasErrorCode,
  NotFoundError,
  ValidationError,
} from '@/lib/errors';
import { createAuditLog } from '@/modules/audit/services/audit.service';

import {
  BULK_PROBLEM_TRANSACTION_TIMEOUT_MS,
  PROBLEM_HAS_SUBMISSIONS_MESSAGE,
  PROBLEM_SLUG_TAKEN_MESSAGE,
} from '../constants';
import {
  findPublishedProblemBySlug,
  findPublishedProblems,
  findPublishedProblemTopics,
  findPublishedProblemDifficultyCounts,
  findAdminProblems,
  findProblemBySlug,
  lockProblem,
  createProblemRecord,
  updateProblemRecord,
  deleteProblemRecord,
  withProblemTransaction,
} from '../repositories/problem.repository';
import {
  assertCanChangeContent,
  assertCanEditItem,
  type ContentActor,
} from './content-permission.service';

function throwSlugTaken(error: unknown): never {
  if (hasErrorCode(error, DATABASE_ERROR_CODES.UNIQUE_VIOLATION)) {
    throw new ConflictError(PROBLEM_SLUG_TAKEN_MESSAGE);
  }

  throw error;
}

function throwHasSubmissions(error: unknown): never {
  if (hasErrorCode(error, DATABASE_ERROR_CODES.FOREIGN_KEY_VIOLATION)) {
    throw new ConflictError(PROBLEM_HAS_SUBMISSIONS_MESSAGE);
  }

  throw error;
}

export async function listPublishedProblems(input: ProblemListQuery, userId?: string) {
  const { problems, total } = await findPublishedProblems(input, userId);

  return {
    data: problems,
    pagination: {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    },
  };
}

export async function listAdminProblems(input: ProblemAdminListQuery) {
  const { problems, total } = await findAdminProblems(input);

  return {
    data: problems,
    pagination: {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    },
  };
}

export async function getPublishedProblem(slug: string) {
  const problem = await findPublishedProblemBySlug(slug);

  if (!problem) {
    throw new NotFoundError('Problem');
  }

  return problem;
}

export async function createProblem(input: CreateProblemInput, createdById: string) {
  return withProblemTransaction(async (tx) => {
    const problem = await createProblemRecord(input, createdById, tx).catch(throwSlugTaken);

    await createAuditLog(
      {
        actorId: createdById,
        action: 'PROBLEM_CREATED',
        targetType: 'PROBLEM',
        targetId: problem.id,
      },
      tx,
    );

    return problem;
  });
}

export async function bulkCreateProblems(inputs: CreateProblemInput[], createdById: string) {
  return withProblemTransaction(
    async (tx) => {
      const seenSlugs = new Set<string>();

      for (const [index, input] of inputs.entries()) {
        if (seenSlugs.has(input.slug)) {
          throw new ValidationError([
            {
              field: `problems.${index}.slug`,
              message: `Duplicate slug "${input.slug}" in the uploaded file`,
            },
          ]);
        }

        seenSlugs.add(input.slug);

        const existingProblem = await findProblemBySlug(input.slug, tx);

        if (existingProblem) {
          throw new ValidationError([
            {
              field: `problems.${index}.slug`,
              message: `A problem with slug "${input.slug}" already exists`,
            },
          ]);
        }
      }

      const createdProblems = [];

      for (const input of inputs) {
        const problem = await createProblemRecord(input, createdById, tx).catch(throwSlugTaken);

        await createAuditLog(
          {
            actorId: createdById,
            action: 'PROBLEM_CREATED',
            targetType: 'PROBLEM',
            targetId: problem.id,
          },
          tx,
        );

        createdProblems.push(problem);
      }

      return createdProblems;
    },
    { timeout: BULK_PROBLEM_TRANSACTION_TIMEOUT_MS },
  );
}

export async function updateProblem(id: string, input: UpdateProblemInput, actor: ContentActor) {
  assertCanChangeContent(actor, input);

  return withProblemTransaction(async (tx) => {
    const existing = await lockProblem(id, tx);

    if (!existing) {
      throw new NotFoundError('Problem');
    }

    assertCanEditItem(actor, input, existing.status);

    const problem = await updateProblemRecord(id, input, existing.publishedAt, tx).catch(
      throwSlugTaken,
    );

    await createAuditLog(
      {
        actorId: actor.id,
        action: 'PROBLEM_UPDATED',
        targetType: 'PROBLEM',
        targetId: problem.id,
      },
      tx,
    );

    return problem;
  });
}

export async function deleteProblem(id: string, actorId: string) {
  return withProblemTransaction(async (tx) => {
    const existing = await lockProblem(id, tx);

    if (!existing) {
      throw new NotFoundError('Problem');
    }

    await deleteProblemRecord(id, tx).catch(throwHasSubmissions);

    await createAuditLog(
      {
        actorId,
        action: 'PROBLEM_DELETED',
        targetType: 'PROBLEM',
        targetId: id,
      },
      tx,
    );

    return { id };
  });
}

export async function listPublishedProblemTopics() {
  const topics = await findPublishedProblemTopics();

  return topics.map(({ name, slug, _count }) => ({
    name,
    slug,
    count: _count.problems,
  }));
}

export async function listPublishedProblemDifficultyCounts() {
  return findPublishedProblemDifficultyCounts();
}
