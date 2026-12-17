# Playbook: add a feature

Adding an `announcements` domain to the public website.

## 1. Confirm it is a feature

A feature is **one area of the club's world**: events, announcements, team,
projects, gallery.

It is a feature if:

- it has domain types (what _is_ an announcement?)
- it has data access
- it will be used on more than one page, or by the CMS

It is **not** a feature if it is one page's layout. `features/homepage/` is a
mistake — the homepage is a page, and sections cover it.

## 2. Create the folders

```bash
mkdir -p src/features/announcements/{api,components,constants,data,interfaces,lib}
```

```
features/announcements/
  api/          data access — the only place that knows where data comes from
  components/   one folder per component
  constants/    limits, locales, keys
  data/         placeholder records (Phase 1 only)
  interfaces/   the domain shape
  lib/          helpers used only here
  index.ts      the public API
```

Only create the folders you actually need.

## 3. Define the domain shape

```ts
// interfaces/announcement.interface.ts
export interface Announcement {
  id: string;
  slug: string;
  title: string;
  body: string;
  publishedAt: string;
}
```

```ts
// interfaces/index.ts
export type * from './announcement.interface';
```

In Phase 3 this file re-exports the type from `@pundit/contracts`, and nothing
else changes.

## 4. Name your constants

```ts
// constants/announcement.constants.ts
export const DEFAULT_ANNOUNCEMENTS_LIMIT = 5;
export const ANNOUNCEMENT_DATE_LOCALE = 'en-IN';
```

There are no code comments in this codebase, so a bare `5` in the API module is
unexplained. The constant name is the explanation.

## 5. Put placeholder data in `data/`

```ts
// data/announcements.data.ts
import type { Announcement } from '../interfaces/announcement.interface';

export const placeholderAnnouncements: Announcement[] = [ ... ];
```

**Only the `api/` module may import this.** In Phase 3 you delete this one file
and change the body of the API functions. If a component imports it directly,
"make the site dynamic" becomes a change to every component at once.

## 6. Write the data access

```ts
// api/announcements.api.ts
import { DEFAULT_ANNOUNCEMENTS_LIMIT } from '../constants/announcement.constants';
import { placeholderAnnouncements } from '../data/announcements.data';
import type { Announcement } from '../interfaces/announcement.interface';
import { byPublishedDateDescending } from '../lib/sort-announcements';

export async function getRecentAnnouncements(
  limit: number = DEFAULT_ANNOUNCEMENTS_LIMIT,
): Promise<Announcement[]> {
  return [...placeholderAnnouncements].sort(byPublishedDateDescending).slice(0, limit);
}
```

**This is the point of the feature.** The function signature is the contract;
its body is an implementation detail that changes exactly once, in Phase 3, to:

```ts
return apiFetch(`/announcements?limit=${limit}&sort=-publishedAt`, z.array(announcementSchema));
```

`announcementSchema` comes from `@pundit/contracts`. `apiFetch` validates the
response against it, so a field the API renamed fails loudly here instead of
rendering `undefined` three components later.

Nothing that calls it changes. → [ADR-0008](../decisions/0008-data-source-boundary.md)

## 7. Write the components

```
components/AnnouncementCard/
  AnnouncementCard.tsx
  AnnouncementCard.interface.ts
  index.ts
```

```ts
// AnnouncementCard.interface.ts
import type { Announcement } from '../../interfaces/announcement.interface';

export interface AnnouncementCardProps {
  announcement: Announcement;
}
```

**It takes data as a prop; it does not fetch.** A component that fetches its own
data makes a list of ten into ten requests, cannot be used where the data is
already loaded, and cannot be tested without a mock server.

```ts
// components/AnnouncementCard/index.ts
export { AnnouncementCard } from './AnnouncementCard';
export type { AnnouncementCardProps } from './AnnouncementCard.interface';

// components/index.ts
export * from './AnnouncementCard';
```

## 8. Write the public API

```ts
// index.ts
export * from './api';
export * from './components';
export * from './constants';
export type * from './interfaces';
```

The module barrel re-exports its folder barrels. **`data/` and `lib/` are
deliberately absent** — placeholder records and internal helpers stay private,
so Phase 3 can delete them without touching a single caller.

That is the rule: privacy is decided by what a folder barrel omits, one level
down, where the author can see the files.

## 9. Use it from a section

```tsx
import { AnnouncementCard, getRecentAnnouncements } from '@/features/announcements';
```

Never `@/features/announcements/api/announcements.api`. The linter rejects it.

## Rules

- **No importing `sections/` or `app/`.** Dependencies point downward.
- **No importing another feature's internals.** Through its `index.ts` only.
- **No `@pundit/db`.** Frontends talk to the API.
- **No code comments.** Push the explanation into a name, a file, or a folder.

## When to add a hook

Only when you need client-side state: a filter, a form, an optimistic update.

```
features/announcements/hooks/useAnnouncementFilter.ts
```

Server components can `await` data directly. Do not reach for a hook to fetch
something a server component could load.

## Checklist

- [ ] It is a domain, not a page
- [ ] The domain shape is in `interfaces/`
- [ ] All data access is in `api/`
- [ ] Placeholder records are in `data/`, read only by `api/`
- [ ] Magic numbers and strings are named in `constants/`
- [ ] Each component is its own folder with an explicit `index.ts`
- [ ] Components take data as props
- [ ] `index.ts` exposes `api`, `components`, `constants`, `interfaces` — not
      `data` or `lib`
- [ ] No imports from `sections/`, `app/`, or `@pundit/db`
- [ ] No code comments
