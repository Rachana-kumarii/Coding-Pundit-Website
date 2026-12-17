# Testing

## The philosophy

**Test decisions, not markup.**

A test earns its place when it would catch a real bug, or when it lets someone
change code confidently. A test that asserts a heading says "Upcoming events"
does neither: it breaks when the copy changes, which is not a bug, and it passes
when the logic breaks, which is.

We are a volunteer team with limited hours. Spending them on tests that only
restate the implementation is worse than writing none, because those tests then
need maintaining forever.

## What to test, by kind of code

| Code                                | Level              | Required?                                 |
| ----------------------------------- | ------------------ | ----------------------------------------- |
| Pure functions, date/format helpers | Unit               | **Yes**                                   |
| Zod schemas in `@pundit/contracts`  | Unit               | **Yes**                                   |
| API services (business rules)       | Unit               | **Yes**                                   |
| API endpoints, including authz      | Integration        | **Yes**                                   |
| Permission and role logic           | Unit + integration | **Yes, both**                             |
| Forms with validation               | Component          | Yes                                       |
| Custom hooks with logic             | Unit               | Yes                                       |
| Presentational components           | —                  | **No**                                    |
| Layout and styling                  | —                  | No                                        |
| Critical user journeys              | E2E                | Auth baseline now; wider Phase 4 journeys |

### Why the "no" row

A test for `<EventCard>` that checks the title renders is asserting that React
works. It costs time to write, time to maintain, and breaks on every copy
change. Visual correctness is better checked by looking at it, and by the
screenshot in your PR.

### Why authorization is non-negotiable

Every endpoint that checks a permission needs tests for **both** outcomes:

- not signed in → 401
- signed in, lacking the permission → 403
- signed in, holding it → success

A suite that only proves the allowed case tells you nothing about whether the
denial works — and the denial is the security-relevant half. A permission check
that silently passes everyone looks identical to a working one from the happy
path.

## Tools

| Level                | Tool                                               |
| -------------------- | -------------------------------------------------- |
| Unit and integration | Vitest                                             |
| API integration      | Vitest + Fastify `app.inject()`                    |
| Component            | Vitest + Testing Library (when we need it)         |
| E2E                  | Playwright (auth baseline; wider Phase 4 journeys) |

## API tests

Use `app.inject()`. It exercises real routing, real validation, and the real
error handler, in-process — no port, no race, no teardown.

```ts
describe('GET /api/v1/health', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp();
  });
  afterAll(async () => {
    await app.close();
  });

  it('reports the service as healthy', async () => {
    const response = await app.inject({ method: 'GET', url: '/api/v1/health' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({ data: { status: 'ok' } });
  });
});
```

Tests that start a real HTTP server need free ports and cleanup, and they fail
intermittently in CI for reasons nobody enjoys chasing.

## Writing a good test

### Name it as a sentence about behaviour

```ts
✅ it('rejects a role assignment from a non-super-admin')
✅ it('returns only published events to anonymous callers')
❌ it('works')
❌ it('test 1')
```

When it fails at 11pm, the name is the first thing anyone reads. It should say
what broke without opening the file.

### Arrange, act, assert

```ts
it('excludes events that have already happened', async () => {
  // Arrange
  const events = [pastEvent, futureEvent];

  // Act
  const result = filterUpcoming(events, now);

  // Assert
  expect(result).toEqual([futureEvent]);
});
```

### Test behaviour, not implementation

```ts
// ❌ breaks on any refactor, proves nothing about correctness
expect(service.repository.findMany).toHaveBeenCalledWith({ where: { status: 'PUBLISHED' } });

// ✅ still passes after a rewrite, fails if the behaviour is wrong
expect(result.every((e) => e.status === 'PUBLISHED')).toBe(true);
```

A test coupled to implementation has to be rewritten every time the code is —
which means it stops being a safety net and becomes a tax on refactoring.

### Cover the edges

The bugs are rarely in the happy path. For each thing you test, ask:

- Empty list? Missing optional field?
- Boundary — exactly at the limit, one over?
- Timezone and date boundaries (this is a recurring source of real bugs)
- Not signed in? Signed in without the permission?

## What we do not do

**No coverage target.** A percentage is easy to hit with tests that assert
nothing. We would rather have twenty tests that would each catch a real bug than
two hundred that produce a number.

**No mocking our own modules to make a test pass.** If a service is hard to test
without mocking three things, the service is doing too much. Fix the design; the
test difficulty was the signal.

## Running them

```bash
pnpm test                          # everything
pnpm --filter @pundit/api test     # one package
pnpm --filter @pundit/api test:watch
```

CI runs `pnpm test` on every PR. A failing test blocks merge.

## E2E — Auth baseline and Phase 4

Playwright covers the auth session path now and stays limited to the few
journeys where a break is a crisis:

- A member registers with student details and waits for admin approval
- An approved member signs in, refreshes a session, and signs out
- A visitor loads the homepage and opens an event
- An editor creates a draft and publishes it
- A non-admin cannot reach the roles screen

The CMS journeys remain Phase 4, when the CMS is built. E2E tests are slow and
go flaky if overused. Keep the list short and about things that must never break.
