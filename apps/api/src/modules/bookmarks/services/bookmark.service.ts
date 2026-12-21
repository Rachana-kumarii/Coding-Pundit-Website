import { DATABASE_ERROR_CODES, hasErrorCode, NotFoundError } from '@/lib/errors';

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

  try {
    return await createBookmark(userId, problemId);
  } catch (error) {
    if (hasErrorCode(error, DATABASE_ERROR_CODES.FOREIGN_KEY_VIOLATION)) {
      throw new NotFoundError('Problem');
    }

    throw error;
  }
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
