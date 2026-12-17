import { placeholderCategories, placeholderDiscussions } from '../data/community.data';
import type { Discussion, DiscussionCategory } from '../interfaces/discussion.interface';

export async function getDiscussionCategories(): Promise<DiscussionCategory[]> {
  return placeholderCategories;
}

export async function getDiscussions(): Promise<Discussion[]> {
  return placeholderDiscussions;
}
