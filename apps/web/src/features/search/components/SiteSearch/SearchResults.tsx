import { ArrowUpRight } from 'lucide-react';
import type { Route } from 'next';
import Link from 'next/link';

import { cn } from '@pundit/ui';

import { SEARCH_GROUP_LABELS } from '../../constants';

import { getOptionId } from './get-option-id';
import { describeShownCount, SITE_SEARCH_TEXT } from './SiteSearch.constants';
import type { SearchResultsProps } from './SiteSearch.interface';

export function SearchResults({
  id,
  groups,
  activeId,
  isSearching,
  onHover,
  onSelect,
}: SearchResultsProps) {
  return (
    <div
      id={id}
      role="listbox"
      aria-label={SITE_SEARCH_TEXT.results}
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2"
    >
      {groups.map((group) => (
        <div key={group.id} role="group" aria-labelledby={`${id}-${group.id}`} className="pb-2">
          <div className="text-muted-foreground flex items-center justify-between px-3 py-2 text-xs">
            <p id={`${id}-${group.id}`} className="font-medium">
              {SEARCH_GROUP_LABELS[group.id]}
            </p>
            {isSearching && group.total > group.items.length && (
              <p className="tabular-nums">{describeShownCount(group.items.length, group.total)}</p>
            )}
          </div>

          {group.items.map((item) => {
            const optionId = getOptionId(id, group.id, item.id);
            const isActive = optionId === activeId;
            const isExternal = !item.href.startsWith('/');

            return (
              <Link
                key={item.id}
                id={optionId}
                role="option"
                aria-selected={isActive}
                tabIndex={-1}
                href={item.href as Route}
                prefetch={false}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                onClick={onSelect}
                onPointerMove={() => onHover(optionId)}
                className={cn(
                  'block scroll-my-10 rounded-xl px-3 py-2.5',
                  isActive && 'bg-secondary text-secondary-foreground',
                )}
              >
                <span className="flex items-center gap-1.5 text-sm font-medium">
                  <span className="truncate">{item.title}</span>
                  {isExternal && (
                    <ArrowUpRight
                      aria-label={SITE_SEARCH_TEXT.newTab}
                      className="text-muted-foreground size-3.5 shrink-0"
                    />
                  )}
                </span>
                <span className="text-muted-foreground mt-0.5 block truncate text-xs">
                  {item.detail}
                </span>
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );
}
