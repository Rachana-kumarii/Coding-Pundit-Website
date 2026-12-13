import type { SubmissionHistoryQuery } from '@pundit/contracts';

import { NotFoundError } from '@/lib/errors';

import { findUserSubmissionById, findUserSubmissions } from '../repositories/submission.repository';

export async function listUserSubmissions(userId: string, input: SubmissionHistoryQuery) {
  const { submissions, total } = await findUserSubmissions(userId, input);

  return {
    data: submissions,
    pagination: {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    },
  };
}

export async function getUserSubmission(id: string, userId: string) {
  const submission = await findUserSubmissionById(id, userId);

  if (!submission) {
    throw new NotFoundError('Submission');
  }

  return {
    ...submission,
    results: submission.results.map((result) =>
      result.isHidden
        ? {
            ...result,
            stdout: null,
            stderr: null,
            compileOutput: null,
          }
        : result,
    ),
  };
}
