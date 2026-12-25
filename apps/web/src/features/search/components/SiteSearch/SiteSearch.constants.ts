export const SITE_SEARCH_TEXT = {
  open: 'Search',
  openHint: 'Search (Ctrl K)',
  dialog: 'Search the site',
  newTab: 'opens in a new tab',
  input: 'Search pages, lessons, problems, events and people',
  placeholder: 'Search the whole site',
  close: 'Close search',
  results: 'Search results',
  loading: 'Loading…',
  keyboardHint: '↑ ↓ to move · Enter to open · Esc to close',
  failed: 'Some results could not be loaded.',
  retry: 'Try again',
  noResultsHint: 'Check the spelling or try a shorter word.',
} as const;

export function describeNoResults(query: string): string {
  return `Nothing found for “${query}”`;
}

export function describeShownCount(shown: number, total: number): string {
  return `${shown} of ${total}`;
}

export function describeResultCount(count: number): string {
  return `${count} ${count === 1 ? 'result' : 'results'}`;
}
