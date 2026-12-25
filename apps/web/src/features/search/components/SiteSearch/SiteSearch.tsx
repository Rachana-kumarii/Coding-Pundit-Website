'use client';

import { Search, X } from 'lucide-react';
import {
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';

import { buttonVariants } from '@pundit/ui';

import { useSearchIndex } from '../../hooks/use-search-index';
import { searchGroups } from '../../lib/search-groups';

import { getOptionId } from './get-option-id';
import { SearchResults } from './SearchResults';
import { describeNoResults, describeResultCount, SITE_SEARCH_TEXT } from './SiteSearch.constants';

export function SiteSearch() {
  const listId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>();
  const { index, isLoading, loadIndex } = useSearchIndex();

  const trimmedQuery = query.trim();
  const groups = useMemo(
    () => searchGroups(index?.groups ?? [], trimmedQuery),
    [index, trimmedQuery],
  );
  const optionIds = groups.flatMap((group) =>
    group.items.map((item) => getOptionId(listId, group.id, item.id)),
  );
  const activeId = optionIds.find((id) => id === selectedId) ?? optionIds[0];

  const closeSearch = () => dialogRef.current?.close();

  const openSearch = useCallback(() => {
    if (document.querySelector('dialog[open]')) return;

    dialogRef.current?.showModal();
    void loadIndex();
  }, [loadIndex]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const isShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';

      if (!isShortcut || event.shiftKey || event.altKey || event.defaultPrevented) return;

      event.preventDefault();

      if (dialogRef.current?.open) dialogRef.current.close();
      else openSearch();
    };

    const onPopState = () => dialogRef.current?.close();

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('popstate', onPopState);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('popstate', onPopState);
    };
  }, [openSearch]);

  function moveSelection(step: number) {
    if (!activeId) return;

    const nextIndex = (optionIds.indexOf(activeId) + step + optionIds.length) % optionIds.length;
    const nextId = optionIds[nextIndex];

    if (!nextId) return;

    setSelectedId(nextId);
    document.getElementById(nextId)?.scrollIntoView({ block: 'nearest' });
  }

  function handleInputKeyDown(event: KeyboardEvent) {
    if (event.nativeEvent.isComposing) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      moveSelection(event.key === 'ArrowDown' ? 1 : -1);
    }

    if (event.key === 'Enter' && activeId) {
      event.preventDefault();
      document.getElementById(activeId)?.click();
    }
  }

  function closeOnBackdrop(event: MouseEvent) {
    if (event.target === event.currentTarget) closeSearch();
  }

  function resetSearch() {
    setQuery('');
    setSelectedId(undefined);
  }

  return (
    <>
      <button
        type="button"
        onClick={openSearch}
        aria-label={SITE_SEARCH_TEXT.open}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        title={SITE_SEARCH_TEXT.openHint}
        className={buttonVariants({ variant: 'ghost', size: 'icon' })}
      >
        <Search />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={SITE_SEARCH_TEXT.dialog}
        onClose={resetSearch}
        onClick={closeOnBackdrop}
        className="bg-card text-foreground border-border rounded-card backdrop:bg-ink/50 fixed inset-x-0 top-3 mx-auto max-h-[70dvh] w-[calc(100%-1.5rem)] max-w-xl flex-col overflow-hidden border shadow-2xl backdrop:backdrop-blur-sm open:flex sm:top-[12dvh]"
      >
        <div className="border-border flex items-center gap-3 border-b py-2 pl-5 pr-2">
          <Search aria-hidden="true" className="text-muted-foreground size-4 shrink-0" />
          <input
            type="text"
            role="combobox"
            aria-label={SITE_SEARCH_TEXT.input}
            aria-expanded={optionIds.length > 0}
            aria-controls={listId}
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            autoComplete="off"
            enterKeyHint="go"
            maxLength={100}
            value={query}
            placeholder={SITE_SEARCH_TEXT.placeholder}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedId(undefined);
            }}
            onKeyDown={handleInputKeyDown}
            className="placeholder:text-muted-foreground h-11 min-w-0 flex-1 bg-transparent text-base outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label={SITE_SEARCH_TEXT.close}
            className={buttonVariants({ variant: 'ghost', size: 'icon' })}
          >
            <X />
          </button>
        </div>

        {isLoading && !index ? (
          <p className="text-muted-foreground px-5 py-10 text-center text-sm">
            {SITE_SEARCH_TEXT.loading}
          </p>
        ) : optionIds.length > 0 ? (
          <SearchResults
            id={listId}
            groups={groups}
            activeId={activeId}
            isSearching={trimmedQuery.length > 0}
            onHover={setSelectedId}
            onSelect={closeSearch}
          />
        ) : (
          trimmedQuery && (
            <div className="px-5 py-10 text-center">
              <p className="break-words text-sm font-medium">{describeNoResults(trimmedQuery)}</p>
              <p className="text-muted-foreground mt-1 text-sm">{SITE_SEARCH_TEXT.noResultsHint}</p>
            </div>
          )
        )}

        {index?.hasFailed && (
          <div
            role="alert"
            className="border-border flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3 text-sm"
          >
            {SITE_SEARCH_TEXT.failed}
            <button
              type="button"
              disabled={isLoading}
              onClick={loadIndex}
              className="text-primary cursor-pointer font-medium underline-offset-4 hover:underline disabled:opacity-50"
            >
              {isLoading ? SITE_SEARCH_TEXT.loading : SITE_SEARCH_TEXT.retry}
            </button>
          </div>
        )}

        <p className="border-border text-muted-foreground hidden border-t px-5 py-2.5 text-xs xl:block">
          {SITE_SEARCH_TEXT.keyboardHint}
        </p>
        <p role="status" className="sr-only">
          {trimmedQuery && index && describeResultCount(optionIds.length)}
        </p>
      </dialog>
    </>
  );
}
