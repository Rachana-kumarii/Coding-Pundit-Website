import type { SearchGroupId } from '../../types/search.types';

export function getOptionId(listId: string, groupId: SearchGroupId, itemId: string): string {
  return `${listId}-${groupId}-${itemId}`;
}
