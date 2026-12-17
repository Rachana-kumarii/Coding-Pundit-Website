# Playbook: add a section

Adding the "upcoming events" band to the homepage.

## 1. Confirm it is a section

> A section is one visible band of one page.
> If this page were deleted tomorrow, would the code still be useful?
> **No → section. Yes → feature.**

Reusable logic, domain types, and data fetching are a feature. See
[add-a-feature.md](add-a-feature.md).

## 2. Create the folder

```
apps/web/src/sections/<page>/<slot>/
```

```
apps/web/src/sections/home/upcoming-events/
  UpcomingEventsSection.tsx
  UpcomingEventsSection.constants.ts
  index.ts
```

Named for where it appears, so you can find the code by looking at the site.

## 3. Name the section's decisions

```ts
// UpcomingEventsSection.constants.ts
export const UPCOMING_EVENTS_SECTION_LIMIT = 3;
export const UPCOMING_EVENTS_SECTION_HEADING = 'Upcoming events';
export const UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE =
  'Nothing scheduled right now — follow us to hear about the next one first.';
```

How many to show and what to call it are **this page's** opinions, not facts
about events — so they live with the section, not with the feature.

This codebase has no code comments, so naming them is also what explains them. A
bare `3` in the JSX raises a question nobody can answer a year from now.

## 4. Write the component

```tsx
import { EventCard, getUpcomingEvents } from '@/features/events';

import {
  UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE,
  UPCOMING_EVENTS_SECTION_HEADING,
  UPCOMING_EVENTS_SECTION_LIMIT,
} from './UpcomingEventsSection.constants';

export async function UpcomingEventsSection() {
  const events = await getUpcomingEvents(UPCOMING_EVENTS_SECTION_LIMIT);

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-foreground mb-8 text-2xl font-semibold">
          {UPCOMING_EVENTS_SECTION_HEADING}
        </h2>

        {events.length === 0 ? (
          <p className="text-muted-foreground">{UPCOMING_EVENTS_SECTION_EMPTY_MESSAGE}</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
```

Points worth copying:

- **Data comes from the feature.** `getUpcomingEvents()`, not `fetch`.
- **The section decides "three".** That is a homepage opinion, not a fact about
  events.
- **`<section>` with an `<h2>`.** The page's single `<h1>` lives in its first
  section; every other band gets an `<h2>`.
- **The empty state is written now**, not later. A club with no scheduled events
  is a normal Tuesday, not an edge case.
- **Async server component.** No `'use client'` unless you need state or an
  event handler.

## 5. Add the barrel

```ts
// index.ts
export { UpcomingEventsSection } from './UpcomingEventsSection';
```

One line, and it means the page imports `@/sections/home/upcoming-events` and
you can rename the file freely.

## 6. Render it

```tsx
// apps/web/src/app/page.tsx
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <UpcomingEventsSection />
    </>
  );
}
```

## Rules the linter enforces

**No importing another section.** If two sections need the same thing, it
belongs in a feature or in `components/`.

**No importing from `app/`.** A section must not know which route renders it. If
it needs route data, take it as a prop.

**No `fetch` in the component.** Data comes from a feature's `api/` module.

## When a section gets long

Past roughly 150 lines, split — but split into _private_ sub-components inside
the section folder, imported relatively:

```
sections/home/upcoming-events/
  UpcomingEventsSection.tsx
  UpcomingEventsSection.constants.ts
  EventsGrid.tsx                      private to this section
  index.ts                            exports only UpcomingEventsSection
```

If a sub-component turns out to be useful elsewhere, that is the signal it
belongs in the feature or in `components/` — not that this section should export
it.

## Checklist

- [ ] It is genuinely page-specific
- [ ] Folder named `sections/<page>/<slot>/`
- [ ] Component name ends in `Section`
- [ ] Data comes from a feature, not from `fetch`
- [ ] Empty state handled
- [ ] Correct heading level
- [ ] Responsive at 360px
- [ ] `index.ts` exports it
- [ ] Copy and limits are named in `<Name>.constants.ts`
- [ ] No imports from other sections or from `app/`
- [ ] No code comments
