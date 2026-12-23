import type { DiscussionListItem } from './DiscussionsSection.interface';
import type { DiscussionFeedTab } from './DiscussionsSection.types';

const byNewest = (first: DiscussionListItem, second: DiscussionListItem) =>
  Date.parse(second.createdAt) - Date.parse(first.createdAt);

const byPopularity = (first: DiscussionListItem, second: DiscussionListItem) =>
  second.votes - first.votes || second.comments - first.comments;

export function sortDiscussionFeed(
  discussions: DiscussionListItem[],
  tab: DiscussionFeedTab,
): DiscussionListItem[] {
  if (tab === 'trending') return [...discussions].sort(byPopularity);
  if (tab === 'unanswered') {
    return discussions.filter((discussion) => discussion.comments === 0).sort(byNewest);
  }
  return [...discussions].sort(byNewest);
}
