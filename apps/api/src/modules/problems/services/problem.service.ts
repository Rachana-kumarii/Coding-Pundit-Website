import type {
  CreateProblemInput,
  ProblemAdminListQuery,
  ProblemListQuery,
  UpdateProblemInput,
} from '@pundit/contracts';

import { NotFoundError, ValidationError } from '@/lib/errors';
import { createAuditLog } from '@/modules/audit/services/audit.service';

import {
  findPublishedProblemBySlug,
  findPublishedProblems,
  findAdminProblems,
  findProblemById,
  findProblemBySlug,
  createProblemRecord,
  updateProblemRecord,
  deleteProblemRecord,
  withProblemTransaction,
} from '../repositories/problem.repository';

export async function listPublishedProblems(input: ProblemListQuery) {
  const { problems, total } = await findPublishedProblems(input);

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

export async function bulkCreateProblems(inputs: CreateProblemInput[], createdById: string) {
  return withProblemTransaction(async (tx) => {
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

      createdProblems.push(problem);
    }

    return createdProblems;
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
