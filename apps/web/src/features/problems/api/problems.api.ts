import { adminProblemResponseSchema, problemResponseSchema } from '@pundit/contracts';
import { z } from 'zod';

import { apiFetch, apiFetchPaginated } from '@/lib/api/api-client';
import { ApiRequestError } from '@/lib/api/api-request.error';

import type { CreateProblemInput, UpdateProblemInput } from '@pundit/contracts';

import { PROBLEM_NOT_FOUND_STATUSES } from '../constants/problem.constants';
import type { AdminProblem, Problem } from '../interfaces/problem.interface';
import { fetchAllPages } from '../lib/fetch-all-pages';

const bulkProblemResponseSchema = z.array(adminProblemResponseSchema);

export interface ProblemListFilters {
  search?: string;
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  tag?: string;
  page?: number;
  limit?: number;
  progress?: 'SOLVED' | 'UNSOLVED';
}

export type ProblemPage = Awaited<ReturnType<typeof apiFetchPaginated<Problem>>>;

export async function getProblems(filters: ProblemListFilters = {}): Promise<ProblemPage> {
  const params = new URLSearchParams({
    page: String(filters.page ?? 1),
    limit: String(filters.limit ?? 100),
  });

  if (filters.search) params.set('search', filters.search);
  if (filters.difficulty) params.set('difficulty', filters.difficulty);
  if (filters.tag) params.set('tag', filters.tag);
  if (filters.progress) params.set('progress', filters.progress);

  return apiFetchPaginated(`/problems?${params.toString()}`, problemResponseSchema);
}

export interface ProblemDifficultyCounts {
  ALL: number;
  EASY: number;
  MEDIUM: number;
  HARD: number;
}

export async function getProblemDifficultyCounts(): Promise<ProblemDifficultyCounts> {
  return apiFetch(
    '/problems/difficulty-counts',
    z.object({
      ALL: z.number(),
      EASY: z.number(),
      MEDIUM: z.number(),
      HARD: z.number(),
    }),
  );
}

export interface ProblemTopic {
  name: string;
  slug: string;
  count: number;
}

export async function getProblemTopics(): Promise<ProblemTopic[]> {
  return apiFetch(
    '/problems/topics',
    z.array(
      z.object({
        name: z.string(),
        slug: z.string(),
        count: z.number(),
      }),
    ),
  );
}

export async function getProblemBySlug(slug: string): Promise<Problem | null> {
  try {
    return await apiFetch(`/problems/${encodeURIComponent(slug)}`, problemResponseSchema);
  } catch (error) {
    if (error instanceof ApiRequestError && PROBLEM_NOT_FOUND_STATUSES.includes(error.status)) {
      return null;
    }

    throw error;
  }
}

export interface ProblemAdminListFilters extends ProblemListFilters {
  status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
}

export async function getAdminProblems(
  filters: ProblemAdminListFilters = {},
): Promise<Awaited<ReturnType<typeof apiFetchPaginated<AdminProblem>>>> {
  const params = new URLSearchParams({
    page: String(filters.page ?? 1),
    limit: String(filters.limit ?? 100),
  });

  if (filters.search) params.set('search', filters.search);
  if (filters.difficulty) params.set('difficulty', filters.difficulty);
  if (filters.tag) params.set('tag', filters.tag);
  if (filters.status) params.set('status', filters.status);

  return apiFetchPaginated(`/problems/admin?${params.toString()}`, adminProblemResponseSchema);
}

export async function getAllAdminProblems(): Promise<AdminProblem[]> {
  return fetchAllPages((page) => getAdminProblems({ page }));
}

export async function createProblem(input: CreateProblemInput): Promise<AdminProblem> {
  return apiFetch('/problems', adminProblemResponseSchema, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function bulkCreateProblems(inputs: CreateProblemInput[]): Promise<AdminProblem[]> {
  return apiFetch('/problems/bulk', bulkProblemResponseSchema, {
    method: 'POST',
    body: JSON.stringify(inputs),
  });
}

export async function updateProblem(id: string, input: UpdateProblemInput): Promise<AdminProblem> {
  return apiFetch(`/problems/${encodeURIComponent(id)}`, adminProblemResponseSchema, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export async function deleteProblem(id: string): Promise<{ id: string }> {
  return apiFetch(`/problems/${encodeURIComponent(id)}`, z.object({ id: z.uuid() }), {
    method: 'DELETE',
  });
}
