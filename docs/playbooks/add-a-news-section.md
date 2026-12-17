# Walkthrough: add a news section to the homepage

**The task:** the club wants the latest news shown at the top of the homepage,
and a `/news` page listing everything.

This document walks through it completely — every file, in the order you create
them. **The code below is really in the repository**, so you can open each file
next to this page and compare.

If you only ever read one playbook, read this one. Every other section you build
follows the same seven steps.

> New here? Read [Day one](../start-here/00-day-one.md) first — it is ten
> minutes and explains the page/section/feature idea this page assumes.

---

## Before you write anything: two questions

### 1. Is this a section or a feature? (It is both.)

> A **section** is one band of one page. "The news strip on the homepage."
> A **feature** is a domain. "What a news article is, and where to get one."

The homepage strip and the `/news` page show the _same_ news in _different_
layouts. So:

- what a news article **is**, and how to fetch it → **feature** `features/news/`
- how the homepage **displays** it → **section** `sections/home/latest-news/`
- how the news page **displays** it → **section** `sections/news/news-list/`

If you skipped the feature and put the data in the section, the `/news` page
would have to either copy it or import the homepage's section. Both are bad, and
[Sections and features](../architecture/04-sections-and-features.md) explains why
at length.

### 2. Does it already exist?

```bash
grep -ri "news" apps/web/src --include="*.ts" --include="*.tsx" -l
```

Thirty seconds. Do it every time.

---

## The order

Build **inwards out**: the data first, the display last. Each step only uses
things that already exist, so you are never writing against something imaginary.

```
  1. interfaces/   what a news article is
  2. constants/    the numbers and strings
  3. data/         placeholder articles
  4. lib/          small helpers
  5. api/          the function sections call        ← the feature is done
  6. index.ts      what the feature exposes
  ────────────────────────────────────────────────
  7. sections/     the display                       ← then the section
  8. app/          one line to show it
```

---

## Step 1 — What is a news article?

```bash
mkdir -p apps/web/src/features/news/{api,constants,data,interfaces,lib}
```

```ts
// apps/web/src/features/news/interfaces/news.interface.ts
export interface NewsArticle {
  id: string;
  slug: string;
  headline: string;
  summary: string;
  publishedAt: string;
}
```

```ts
// apps/web/src/features/news/interfaces/index.ts
export type * from './news.interface';
```

`publishedAt` is a `string`, not a `Date`. Dates arrive from an API as ISO text
(`"2026-09-18T09:30:00.000Z"`), and converting them to `Date` at the edge means
every layer has to remember to convert back. Keep the wire shape; format it only
when you display it (step 4).

Every folder gets an `index.ts` that re-exports its files. That is what lets the
rest of the code import `@/features/news` instead of a deep path.

---

## Step 2 — Name the numbers and strings

```ts
// apps/web/src/features/news/constants/news.constants.ts
export const DEFAULT_LATEST_NEWS_LIMIT = 5;
export const NEWS_DATE_LOCALE = 'en-IN';
export const NEWS_TIME_ZONE = 'Asia/Kolkata';
```

```ts
// apps/web/src/features/news/constants/index.ts
export * from './news.constants';
```

**This codebase has no code comments**, so a bare `5` or `'Asia/Kolkata'` in the
middle of a function is unexplained forever. The constant name _is_ the
explanation. This will feel excessive for about a week; then you will open a
file you did not write and be glad.

---

## Step 3 — Placeholder articles

There is no backend yet (see [the roadmap](../roadmap.md)), so the news comes
from a file.

```ts
// apps/web/src/features/news/data/news.data.ts
import type { NewsArticle } from '../interfaces/news.interface';

export const placeholderNews: NewsArticle[] = [
  {
    id: '1',
    slug: 'hacktoberfest-winners-2026',
    headline: 'Coding Pundit members top Hacktoberfest 2026',
    summary: 'Eleven members crossed four merged pull requests during October.',
    publishedAt: '2026-09-18T09:30:00.000Z',
  },
];
```

```ts
// apps/web/src/features/news/data/index.ts
export * from './news.data';
```

**Only `api/` may import this file.** That is the rule that makes the backend
switch cheap later: in Phase 3 you delete `data/` and change four lines in
`api/`, and not one component changes. If a section imported the placeholder
array directly, every section would have to be rewritten instead.

---

## Step 4 — Small helpers

```ts
// apps/web/src/features/news/lib/format-news-date.ts
import { NEWS_DATE_LOCALE, NEWS_TIME_ZONE } from '../constants/news.constants';

export function formatNewsDate(isoDate: string): string {
  return new Intl.DateTimeFormat(NEWS_DATE_LOCALE, {
    day: 'numeric',
    month: 'short',
    timeZone: NEWS_TIME_ZONE,
  }).format(new Date(isoDate));
}
```

```ts
// apps/web/src/features/news/lib/sort-news.ts
import type { NewsArticle } from '../interfaces/news.interface';

export function byPublishedDateDescending(a: NewsArticle, b: NewsArticle): number {
  return b.publishedAt.localeCompare(a.publishedAt);
}
```

Fixing the time zone matters: without it the date is formatted in the _reader's_
zone, so an event posted at 9am in Itanagar shows as the previous day for
someone abroad.

Helpers used by only this feature live here. If the events feature later needs
`formatNewsDate`, that is when it moves up to `src/lib/` — not before.

---

## Step 5 — The function sections will call

This is the important file in the whole feature.

```ts
// apps/web/src/features/news/api/news.api.ts
import { DEFAULT_LATEST_NEWS_LIMIT } from '../constants/news.constants';
import { placeholderNews } from '../data/news.data';
import type { NewsArticle } from '../interfaces/news.interface';
import { byPublishedDateDescending } from '../lib/sort-news';

export async function getLatestNews(
  limit: number = DEFAULT_LATEST_NEWS_LIMIT,
): Promise<NewsArticle[]> {
  return [...placeholderNews].sort(byPublishedDateDescending).slice(0, limit);
}

export async function getAllNews(): Promise<NewsArticle[]> {
  return [...placeholderNews].sort(byPublishedDateDescending);
}
```

Two things to notice.

**It is `async` even though nothing awaits.** When the API exists, the body
becomes `return apiFetch('/news?limit=' + limit, z.array(newsArticleSchema))` — and because
the signature already returns a promise, **nothing that calls it changes**. That
is the entire reason we can build a real website before the backend exists.
→ [ADR-0008](../decisions/0008-data-source-boundary.md)

**`[...placeholderNews]` copies before sorting.** `.sort()` mutates. Sorting the
shared array would reorder it for every other caller — a bug that shows up as
"the order changes depending on which page you visited first", which is
genuinely horrible to track down.

```ts
// apps/web/src/features/news/api/index.ts
export * from './news.api';
```

---

## Step 6 — What the feature exposes

```ts
// apps/web/src/features/news/index.ts
export * from './api';
export * from './constants';
export * from './lib';
export type * from './interfaces';
```

**`data/` is deliberately missing.** Anything not listed here is private, and
the linter stops other code from reaching past this file. That is what lets you
rename, split, or delete anything inside `features/news/` without breaking
somebody else's work.

The feature is now done. It knows nothing about the homepage.

---

## Step 7 — The homepage section

```bash
pnpm new:section home latest-news --client
```

That creates the folder with the right file names. Use `--client` when the
section needs to respond to the user (hover, click, typing); leave it off for
plain display.

### 7a. The section's own decisions

```ts
// LatestNewsSection.constants.ts
export const LATEST_NEWS_SECTION_LIMIT = 5;
export const LATEST_NEWS_SECTION_LABEL = 'Latest news';
export const LATEST_NEWS_SECTION_LINK_TEXT = 'View all news';
export const LATEST_NEWS_SECTION_EMPTY_MESSAGE = 'No news yet — check back soon.';
```

_How many_ to show and _what to call it_ are the homepage's opinions, not facts
about news — so they live with the section. The `/news` page will make different
choices from the same feature.

### 7b. The shape the view needs

```ts
// LatestNewsSection.interface.ts
export interface NewsTickerItem {
  id: string;
  headline: string;
  publishedLabel: string;
}

export interface LatestNewsViewProps {
  items: NewsTickerItem[];
}
```

This is **not** `NewsArticle`. The strip shows a headline and a short date, and
nothing else. Giving the view its own small shape means:

- the view cannot accidentally depend on a field it should not show,
- date formatting happens once, in one place, not inside JSX,
- when the API adds or renames a field, only the mapping in 7c changes.

This one habit is what keeps UI code stable while the backend moves underneath
it.

### 7c. The section: fetch, handle empty, map, render

```tsx
// LatestNewsSection.tsx
import { formatNewsDate, getLatestNews } from '@/features/news';

import {
  LATEST_NEWS_SECTION_EMPTY_MESSAGE,
  LATEST_NEWS_SECTION_LABEL,
  LATEST_NEWS_SECTION_LIMIT,
} from './LatestNewsSection.constants';
import type { NewsTickerItem } from './LatestNewsSection.interface';
import { LatestNewsView } from './LatestNewsSection.view';

export async function LatestNewsSection() {
  const articles = await getLatestNews(LATEST_NEWS_SECTION_LIMIT);

  if (articles.length === 0) {
    return (
      <section aria-label={LATEST_NEWS_SECTION_LABEL} /* ... */>
        <p>{LATEST_NEWS_SECTION_EMPTY_MESSAGE}</p>
      </section>
    );
  }

  const items: NewsTickerItem[] = articles.map((article) => ({
    id: article.id,
    headline: article.headline,
    publishedLabel: formatNewsDate(article.publishedAt),
  }));

  return <LatestNewsView items={items} />;
}
```

Four jobs, in order: **fetch → handle empty → map → hand off.**

**Write the empty state now, not later.** A club with no news this week is a
normal Tuesday, not an edge case. A section that assumes data renders a broken
strip the first time the list is empty — usually on launch day.

### 7d. The view: props in, markup out

```tsx
// LatestNewsSection.view.tsx
'use client';

import { useState } from 'react';

import type { LatestNewsViewProps } from './LatestNewsSection.interface';

export function LatestNewsView({ items }: LatestNewsViewProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section onMouseEnter={() => setIsPaused(true)} /* ... */>
      {items.map((item) => (
        <li key={item.id}>
          <span>{item.publishedLabel}</span>
          <span>{item.headline}</span>
        </li>
      ))}
    </section>
  );
}
```

### Why two files instead of one?

Not our preference — **React's rule.** A component marked `'use client'` runs in
the browser, and a browser component cannot `await` data. A component that
awaits data cannot use `useState`.

So the moment a section needs _both_, it must be two components:

|                                 | `LatestNewsSection.tsx` | `LatestNewsSection.view.tsx` |
| ------------------------------- | ----------------------- | ---------------------------- |
| Runs on                         | the server              | the browser                  |
| Can `await` data                | ✅                      | ❌                           |
| Can use `useState`, `onClick`   | ❌                      | ✅                           |
| Ships JavaScript to the visitor | no                      | yes                          |

**If your section has no interactivity, skip the `.view.tsx` entirely** — one
file is correct, and that is what `sections/home/upcoming-events/` does. Only
split when React forces you to.

Keep the `'use client'` file as small as the interactive part. Everything inside
a client component becomes client code, so marking a whole section client makes
the visitor download markup that could have been plain HTML.

### 7e. The loading placeholder

```tsx
// LatestNewsSection.skeleton.tsx
export function LatestNewsSkeleton() {
  return (
    <section aria-busy="true" /* ... */>
      <div className="bg-border h-3 w-24 animate-pulse rounded" />
    </section>
  );
}
```

It should be the same height as the real section. If it is not, the page jumps
when the data arrives, which is jarring and hurts your Google ranking.

### 7f. The public surface

```ts
// index.ts
export { LatestNewsSection } from './LatestNewsSection';
export { LatestNewsSkeleton } from './LatestNewsSection.skeleton';
```

The view and its constants stay private — the page has no business rendering
`LatestNewsView` on its own.

---

## Step 8 — Show it on the page

```tsx
// apps/web/src/app/page.tsx
import { Suspense } from 'react';

import { HeroSection } from '@/sections/home/hero';
import { LatestNewsSection, LatestNewsSkeleton } from '@/sections/home/latest-news';
import { UpcomingEventsSection } from '@/sections/home/upcoming-events';

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<LatestNewsSkeleton />}>
        <LatestNewsSection />
      </Suspense>
      <HeroSection />
      <UpcomingEventsSection />
    </>
  );
}
```

`Suspense` lets the rest of the homepage render immediately while the news is
still loading; the skeleton holds the space. Without it, one slow section delays
the whole page.

**That is the only edit outside your own folder.** Which is the point: two
people can add two homepage sections on the same afternoon and their only
conflict is one import line.

---

## Reusing the feature: the `/news` page

The feature already has `getAllNews()`, so the listing page is a new section and
a four-line route.

```tsx
// apps/web/src/sections/news/news-list/NewsListSection.tsx
import { formatNewsDate, getAllNews } from '@/features/news';

export async function NewsListSection() {
  const articles = await getAllNews();
  // ... different layout, same feature
}
```

```tsx
// apps/web/src/app/news/page.tsx
import type { Metadata } from 'next';

import { NewsListSection } from '@/sections/news/news-list';

export const metadata: Metadata = {
  title: 'News',
  description: 'Announcements, results, and updates from Coding Pundit.',
};

export default function NewsPage() {
  return <NewsListSection />;
}
```

Then add it to the menu:

```ts
// apps/web/src/config/navigation.config.ts
export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'News', href: '/news' },
];
```

**This is the payoff for step 5.** The second page cost one section and one
route, because the "what is news and where does it come from" work was already
done and was not tangled up in the homepage's layout.

> **If the build complains that `'/news'` is not a `Route`:** run
> `pnpm --filter @pundit/web build` once. Next.js generates the list of valid
> routes during the build, so a brand-new page is unknown to the typechecker
> until then. This is a feature — it means a typo in a link fails the build
> instead of becoming a 404 a visitor finds.

---

## Step 9 — Check your work

```bash
pnpm format:check && pnpm lint && pnpm typecheck && pnpm test
```

Same commands CI runs. Then look at the page at 360px wide (phone size) — most
of our visitors are on a phone.

### The checklist

- [ ] Feature has no idea the homepage exists
- [ ] Placeholder data is in `data/`, imported only by `api/`
- [ ] Feature's `index.ts` does not export `data/`
- [ ] Section's empty state is written
- [ ] View has its own item shape, not the domain shape
- [ ] `'use client'` only on the file that truly needs it
- [ ] Numbers and strings are named constants
- [ ] No code comments
- [ ] One line added to the page, nothing else outside your folder

---

## What you now know how to do

Every section follows these steps. Building the events section, the gallery, the
team page — same seven files, different content.

When you hit something this page did not cover:

| Question                            | Page                                                                   |
| ----------------------------------- | ---------------------------------------------------------------------- |
| Where does this particular file go? | [Where does this code go?](where-does-this-code-go.md)                 |
| How do I add a whole new page?      | [Add a page](add-a-page.md)                                            |
| What do I call things?              | [Naming](../conventions/01-naming.md)                                  |
| How do I open a pull request?       | [Your first contribution](../start-here/03-your-first-contribution.md) |
| Why is the architecture like this?  | [Sections and features](../architecture/04-sections-and-features.md)   |
