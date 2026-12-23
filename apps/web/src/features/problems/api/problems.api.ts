import {
  adminProblemListResponseSchema,
  adminProblemResponseSchema,
  problemResponseSchema,
} from '@pundit/contracts';
import { z } from 'zod';

import { apiFetch } from '@/lib/api/api-client';
import { ApiRequestError } from '@/lib/api/api-request.error';

import type { CreateProblemInput, UpdateProblemInput } from '@pundit/contracts';

import type { AdminProblem, Problem } from '../interfaces/problem.interface';

const problemListSchema = z.array(problemResponseSchema);
const bulkProblemResponseSchema = z.array(adminProblemResponseSchema);

export interface ProblemListFilters {
  search?: string;
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  tag?: string;
  page?: number;
  limit?: number;
}

export async function getProblems(filters: ProblemListFilters = {}): Promise<Problem[]> {
  const params = new URLSearchParams({
    page: String(filters.page ?? 1),
    limit: String(filters.limit ?? 100),
  });

  if (filters.search) params.set('search', filters.search);
  if (filters.difficulty) params.set('difficulty', filters.difficulty);
  if (filters.tag) params.set('tag', filters.tag);

  return apiFetch(`/problems?${params.toString()}`, problemListSchema);
}

export async function getProblemBySlug(slug: string): Promise<Problem | null> {
  try {
    return await apiFetch(`/problems/${encodeURIComponent(slug)}`, problemResponseSchema);
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) {
      return null;
    }

    throw error;
  }
}

export interface ProblemAdminListFilters extends ProblemListFilters {
  status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
}

export async function getAdminProblems(filters: ProblemAdminListFilters = {}): Promise<{
  data: AdminProblem[];
  meta: { pagination: { page: number; limit: number; total: number; totalPages: number } };
}> {
  const params = new URLSearchParams({
    page: String(filters.page ?? 1),
    limit: String(filters.limit ?? 100),
  });

  if (filters.search) params.set('search', filters.search);
  if (filters.difficulty) params.set('difficulty', filters.difficulty);
  if (filters.tag) params.set('tag', filters.tag);
  if (filters.status) params.set('status', filters.status);

  return apiFetch(`/problems/admin?${params.toString()}`, adminProblemListResponseSchema);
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
