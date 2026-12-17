import { beforeEach, describe, expect, it, vi } from 'vitest';

import { NotFoundError } from '@/lib/errors';

import {
  createBookmark,
  deleteBookmark,
  findPublishedProblem,
  findUserBookmarks,
} from '../repositories/bookmark.repository';
import { addBookmark, listUserBookmarks, removeBookmark } from './bookmark.service';

vi.mock('../repositories/bookmark.repository', () => ({
  createBookmark: vi.fn(),
  deleteBookmark: vi.fn(),
  findPublishedProblem: vi.fn(),
  findUserBookmarks: vi.fn(),
}));

describe('bookmark service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('adds a bookmark for a published problem', async () => {
    vi.mocked(findPublishedProblem).mockResolvedValue({ id: 'problem-1' });
    vi.mocked(createBookmark).mockResolvedValue({
      userId: 'user-1',
      problemId: 'problem-1',
    } as Awaited<ReturnType<typeof createBookmark>>);

    const result = await addBookmark('user-1', 'problem-1');

    expect(findPublishedProblem).toHaveBeenCalledWith('problem-1');
    expect(createBookmark).toHaveBeenCalledWith('user-1', 'problem-1');
    expect(result.problemId).toBe('problem-1');
  });

  it('throws NotFoundError when the problem is not published or does not exist', async () => {
    vi.mocked(findPublishedProblem).mockResolvedValue(null);

    await expect(addBookmark('user-1', 'problem-1')).rejects.toBeInstanceOf(NotFoundError);

    expect(createBookmark).not.toHaveBeenCalled();
  });

  it('removes a bookmark for the authenticated user', async () => {
    vi.mocked(deleteBookmark).mockResolvedValue({ count: 1 });

    const result = await removeBookmark('user-1', 'problem-1');

    expect(deleteBookmark).toHaveBeenCalledWith('user-1', 'problem-1');
    expect(result).toEqual({ problemId: 'problem-1' });
  });

  it('returns paginated bookmarks for the authenticated user', async () => {
    vi.mocked(findUserBookmarks).mockResolvedValue({
      bookmarks: [{ problemId: 'problem-1' }],
      total: 21,
    } as Awaited<ReturnType<typeof findUserBookmarks>>);

    const result = await listUserBookmarks('user-1', { page: 2, limit: 10 });

    expect(findUserBookmarks).toHaveBeenCalledWith('user-1', { page: 2, limit: 10 });
    expect(result.pagination).toEqual({
      page: 2,
      limit: 10,
      total: 21,
      totalPages: 3,
    });
    expect(result.data).toHaveLength(1);
  });
});
