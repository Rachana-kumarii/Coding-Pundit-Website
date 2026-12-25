import {
  SEARCH_RESULTS_PER_GROUP,
  SEARCH_SUGGESTION_GROUP_IDS,
  SEARCH_SUGGESTIONS_PER_GROUP,
} from '../constants';
import type { SearchResultGroup } from '../interfaces/search.interface';
import type { SearchGroup, SearchItem } from '../types/search.types';

const MATCH_RANKS = { titleStart: 0, titleWords: 1, titlePart: 2, keywords: 3 } as const;

function toWords(text: string): string[] {
  return text.toLowerCase().match(/[\p{L}\p{N}+#]+/gu) ?? [];
}

function getMatchRank(item: SearchItem, queryWords: string[]): number | null {
  const title = item.title.toLowerCase();
  const titleWords = toWords(title);
  const allWords = [...titleWords, ...item.keywords.flatMap(toWords)];
  const startsAnyWord = (words: string[]) =>
    queryWords.every((queryWord) => words.some((word) => word.startsWith(queryWord)));

  if (titleWords.join(' ').startsWith(queryWords.join(' '))) return MATCH_RANKS.titleStart;
  if (startsAnyWord(titleWords)) return MATCH_RANKS.titleWords;
  if (queryWords.every((queryWord) => title.includes(queryWord))) return MATCH_RANKS.titlePart;

  return startsAnyWord(allWords) ? MATCH_RANKS.keywords : null;
}

function getSuggestions(groups: SearchGroup[]): SearchResultGroup[] {
  return groups
    .filter(({ id }) => SEARCH_SUGGESTION_GROUP_IDS.includes(id))
    .map(({ id, items }) => ({
      id,
      items: items.slice(0, SEARCH_SUGGESTIONS_PER_GROUP),
      total: items.length,
    }));
}

function getMatches({ id, items }: SearchGroup, queryWords: string[]) {
  const matches = items
    .flatMap((item) => {
      const rank = getMatchRank(item, queryWords);

      return rank === null ? [] : [{ item, rank }];
    })
    .sort((first, second) => first.rank - second.rank);

  return {
    id,
    items: matches.slice(0, SEARCH_RESULTS_PER_GROUP).map(({ item }) => item),
    total: matches.length,
    bestRank: matches[0]?.rank ?? MATCH_RANKS.keywords,
  };
}

export function searchGroups(groups: SearchGroup[], query: string): SearchResultGroup[] {
  if (!query.trim()) return getSuggestions(groups).filter(({ items }) => items.length > 0);

  const queryWords = toWords(query);

  if (queryWords.length === 0) return [];

  return groups
    .map((group) => getMatches(group, queryWords))
    .filter(({ items }) => items.length > 0)
    .sort((first, second) => first.bestRank - second.bestRank);
}
