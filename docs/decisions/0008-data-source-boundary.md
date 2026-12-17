# ADR-0008: Frontend data access goes through a feature-level boundary

- **Status:** Accepted
- **Date:** 2026-09-23
- **Deciders:** Coding Pundit maintainers

## Problem

The public website is being built in Phase 1. The API and CMS arrive in Phases 2
and 3. How do we build a real site now without rewriting it when the backend
lands?

## Context

The club needs a website this term. Waiting for the backend means no site for
months, and it means junior frontend contributors have nothing to work on while
the backend is built.

The obvious shortcut is to hardcode content in components now and "make it
dynamic later". That later is expensive: every component that imports a
placeholder array becomes a component to rewrite, and "make the site dynamic"
turns into a change to every page at once, all in one unreviewable PR.

## Decision

Every read goes through a feature's `api/` module. Components and sections call
functions; they never know where data comes from.

```ts
// features/events/api/events.api.ts
export async function getUpcomingEvents(limit = 3): Promise<Event[]> {
  // Phase 1: local content
  return placeholderEvents.filter(isUpcoming).slice(0, limit);

  // Phase 3: return apiFetch(`/events?status=published&limit=${limit}`, z.array(eventSchema));
}
```

The function signature is the contract. Its body is an implementation detail
that changes once.

Rules:

- Components never call `fetch` or `apiFetch` directly.
- Placeholder content lives in `api/*.content.ts`, imported only by the `api/`
  module.
- Domain types are defined in the feature, and re-exported from
  `@pundit/contracts` once the API exists.

## Alternatives considered

### Hardcode content in components now, refactor later

Fastest today. Rejected — it is the problem statement. The refactor touches
every component, lands as one enormous PR, and will be done under time pressure
by whoever inherits it.

### Build the backend first, then the frontend

Architecturally tidier. Rejected because the club needs a site this term, and
because it leaves frontend contributors idle for months — in a project whose
purpose includes teaching them.

### A full mock API server (MSW, json-server)

Closest to the real thing, and it would exercise the network path from day one.

Rejected as too much machinery for the benefit. It is another service to run,
another thing that can be out of sync, and another concept to teach — to produce
data we can get from a typed module. The `api/` boundary already gives us the
property that matters: components cannot tell the difference.

### A CMS-first approach with a headless service

Rejected: self-hosting is a stated goal, and building our own CMS is an explicit
objective of the project rather than an obstacle to route around.

## Consequences

**Easier**

- A real, useful website ships in Phase 1 with no backend.
- Phase 3 changes function bodies, not components — small, reviewable PRs.
- Frontend and backend work proceed in parallel against agreed shapes.
- Data access is centralised, so caching, error handling, and retries have one
  home when we need them.
- Local frontend development needs no database.

**Harder, or costly**

- Indirection that looks unnecessary while the data is local — a contributor
  will reasonably ask why `getUpcomingEvents` is not just an array.
  [features/README.md](../../apps/web/src/features/README.md) answers it.
- Placeholder content can go stale or read as if it were real.
- Some Phase 1 shapes will turn out wrong, and the transition will not be
  literally zero-cost. It is still an order of magnitude smaller than the
  rewrite.
- Discipline required: nothing stops someone importing the content module
  directly, other than review.

## Revisit when

The API is live for all content and the placeholder modules are gone. The
boundary itself stays — it is where caching and error handling will live.
