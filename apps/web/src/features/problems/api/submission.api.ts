import {
  executionResultSchema,
  submissionDetailSchema,
  submissionExecutionResponseSchema,
  submissionHistoryItemSchema,
  submissionHistoryQuerySchema,
  submissionStatsSchema,
} from '@pundit/contracts';

import type {
  SubmissionDetail,
  SubmissionExecutionResponse,
  SubmissionHistoryQuery,
  SubmissionStats,
} from '@pundit/contracts';
import type { ExecutionRequest, ExecutionResult } from '@pundit/contracts/judge';

import { apiFetch, apiFetchPaginated } from '@/lib/api/api-client';

type SubmissionExecutionRequest = Omit<ExecutionRequest, 'mode'> & {
  mode: 'test' | 'submit';
};

export async function executeSubmission(
  input: SubmissionExecutionRequest,
): Promise<SubmissionExecutionResponse> {
  return apiFetch('/submissions', submissionExecutionResponseSchema, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function runCode(
  input: Omit<ExecutionRequest, 'mode' | 'problemId'> & { mode: 'run' },
): Promise<ExecutionResult> {
  return apiFetch('/judge/run', executionResultSchema, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function getSubmissionHistory(query: Partial<SubmissionHistoryQuery> = {}) {
  const parsedQuery = submissionHistoryQuerySchema.parse(query);
  const params = new URLSearchParams();

  Object.entries(parsedQuery).forEach(([key, value]) => {
    if (value !== undefined) params.set(key, String(value));
  });

  return apiFetchPaginated(`/submissions?${params.toString()}`, submissionHistoryItemSchema);
}

export async function getSubmissionStats(): Promise<SubmissionStats> {
  return apiFetch('/submissions/stats', submissionStatsSchema);
}

export async function getSubmissionDetail(id: string): Promise<SubmissionDetail> {
  return apiFetch(`/submissions/${id}`, submissionDetailSchema);
}
