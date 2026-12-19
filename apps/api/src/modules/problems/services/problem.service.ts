import type {
  CreateProblemInput,
  ProblemAdminListQuery,
  ProblemListQuery,
  UpdateProblemInput,
} from '@pundit/contracts';

import { NotFoundError } from '@/lib/errors';
import { createAuditLog } from '@/modules/audit/services/audit.service';

import {
  findPublishedProblemBySlug,
  findPublishedProblems,
  findPublishedProblemTopics,
  findPublishedProblemDifficultyCounts,
  findAdminProblems,
  findProblemById,
  createProblemRecord,
  updateProblemRecord,
  deleteProblemRecord,
  withProblemTransaction,
} from '../repositories/problem.repository';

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
    const problem = await createProblemRecord(input, createdById, tx);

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

export async function updateProblem(id: string, input: UpdateProblemInput, actorId: string) {
  return withProblemTransaction(async (tx) => {
    const existing = await findProblemById(id, tx);

    if (!existing) {
      throw new NotFoundError('Problem');
    }

    const problem = await updateProblemRecord(id, input, tx);

    await createAuditLog(
      {
        actorId,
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
    const existing = await findProblemById(id, tx);

    if (!existing) {
      throw new NotFoundError('Problem');
    }

    await deleteProblemRecord(id, tx);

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
