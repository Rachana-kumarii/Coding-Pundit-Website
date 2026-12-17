import { NotFoundError } from '@/lib/errors';

import {
  createBookmark,
  findPublishedProblem,
  deleteBookmark,
  findUserBookmarks,
} from '../repositories/bookmark.repository';

export async function addBookmark(userId: string, problemId: string) {
  const problem = await findPublishedProblem(problemId);

  if (!problem) {
    throw new NotFoundError('Problem');
  }

  return createBookmark(userId, problemId);
}

export async function removeBookmark(userId: string, problemId: string) {
  await deleteBookmark(userId, problemId);
  return { problemId };
}

export async function listUserBookmarks(userId: string, input: { page: number; limit: number }) {
  const { bookmarks, total } = await findUserBookmarks(userId, input);

  return {
    data: bookmarks,
    pagination: {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    },
  };
}
