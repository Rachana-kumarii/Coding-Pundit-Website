import type { ApiSuccessResponse, PaginatedResponse, PaginationMeta } from '@pundit/contracts';

import type { PaginationInput } from './http.interface';

export function ok<TData>(data: TData): ApiSuccessResponse<TData> {
  return { data };
}

export function paginated<TItem>(
  data: TItem[],
  { page, limit, total }: PaginationInput,
): PaginatedResponse<TItem> {
  const pagination: PaginationMeta = {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };

  return { data, meta: { pagination } };
}
