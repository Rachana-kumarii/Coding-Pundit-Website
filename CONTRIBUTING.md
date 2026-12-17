# Contributing

Thanks for working on this. This page is the short version; each section links
to the detail.

## Before you start

**Three documents, about twenty minutes. That is the whole required reading.**

1. [Day one](docs/start-here/00-day-one.md) — 4 min. The one idea, and how to
   run the site.
2. [Add a section to a page](docs/playbooks/add-a-news-section.md) — 12 min. A
   real task built end to end, every file.
3. [Your first contribution](docs/start-here/03-your-first-contribution.md) —
   5 min. Branch → pull request → merged.

Then keep these three open while you work, and look things up rather than
reading them:
[Where does this code go?](docs/playbooks/where-does-this-code-go.md) ·
[Naming](docs/conventions/01-naming.md) ·
[Glossary](docs/start-here/04-glossary.md)

Everything else in [docs/](docs/) is reference. It exists so the answer is
written down when you need it — not so you read it first.

## The loop

```bash
git checkout develop && git pull origin develop
git checkout -b feat/42-short-description

# ... work, committing as you go ...

pnpm format:check && pnpm lint && pnpm typecheck && pnpm test
git fetch origin && git rebase origin/develop
git push -u origin feat/42-short-description
# open a PR into develop
```

Full walkthrough with explanations:
[docs/start-here/03-your-first-contribution.md](docs/start-here/03-your-first-contribution.md)

## Ground rules

**Take an issue before you build.** Comment on it so two people do not build the
same thing. If something is unclear, ask _in the issue_, before you start.

**Branch from `develop`, PR into `develop`.** Never `main`. Both are protected.

**Name branches `<type>/<issue>-<description>`.**
`feat/42-homepage-hero-section`

**Write commits as `<type>(<scope>): <subject>`.**
`feat(web): add hero section to homepage`
A commit hook checks this and will tell you what is wrong.

**Keep PRs small.** Under 400 changed lines where you can. A 40-file PR does not
get a good review — it gets an approving glance.

**Search before you write.** Duplicating an existing component is the most
common way a codebase like this decays.

```bash
grep -ri "eventcard" apps/ packages/ --include="*.tsx"
```

**Put code in the right place.**
→ [Where does this code go?](docs/playbooks/where-does-this-code-go.md)

**Write no code comments.** This is a deliberate constraint, not a style
preference: a comment is not typechecked, not tested, and rots silently. Push
the explanation into something the toolchain keeps honest — a named constant, a
file suffix, a folder, a lint rule message, or `docs/`. See
[docs/conventions/02-typescript-and-code-style.md](docs/conventions/02-typescript-and-code-style.md#comments).

**One responsibility per file**, named by its suffix: `*.interface.ts`,
`*.types.ts`, `*.schema.ts`, `*.dto.ts`, `*.constants.ts`, `*.data.ts`. If a
file needs two suffixes, it is two files.
→ [Naming](docs/conventions/01-naming.md)

**Update the docs** if you changed a convention. That is part of the work, not a
follow-up.

## Where things go — the short version

| Writing...                          | Goes in                                            |
| ----------------------------------- | -------------------------------------------------- |
| A page                              | `apps/web/src/app/`                                |
| A band of one page                  | `apps/web/src/sections/<page>/<slot>/`             |
| Anything about events/team/projects | `apps/web/src/features/<domain>/`                  |
| A generic Button, Input, Card       | `packages/ui/src/components/`                      |
| Site header, footer, shell          | `apps/web/src/components/`                         |
| An API endpoint                     | `apps/api/src/modules/<domain>/`                   |
| An API request/response shape       | `packages/contracts/src/<domain>/`                 |
| A database table                    | `packages/db/prisma/schema.prisma` (discuss first) |

Every folder has a README with the full rule.

## What must pass before merge

- CI green: format, lint, typecheck, test, build
- An approving review from an admin — maintainers write and open PRs, admins
  review, approve, and merge
- All conversations resolved
- Branch up to date with `develop`

## Review

Changes will be requested. This happens on nearly every PR — it is the process
working, not a verdict on you.

Respond to every comment: "Done", or why you chose differently. **Disagreeing is
fine and often right.** Say so with your reasoning.

If a discussion runs past two rounds, talk directly. Comments are a poor medium
for design disagreements.

Details: [docs/conventions/05-pull-requests-and-review.md](docs/conventions/05-pull-requests-and-review.md)

## Reviewing someone else's PR

Anyone can review anything, and reading other people's PRs is the fastest way to
learn this codebase. Look for correctness, placement, and duplication — not
formatting, which Prettier owns.

Prefix optional comments with `nit:` or `suggestion:` so the author knows what
is blocking. And say what is good, not only what is wrong.

## Security

Never commit a secret. If you do, tell a maintainer and **rotate it** —
deleting the file does not help, it is in the history.

Found a vulnerability? **Do not open a public issue.** Message a maintainer
directly. Finding one is a contribution, not an accusation.

[docs/conventions/07-security.md](docs/conventions/07-security.md)

## Getting help

Being stuck is information, not failure. Being stuck silently for three days is
the only version that costs the team anything.

1. Check the README in the folder you are working in
2. Check [docs/](docs/)
3. Ask in the issue thread or the team channel — with what you ran, the full
   error, and what you already tried

Push a draft PR if you want eyes on an unfinished approach. Nobody minds an
unfinished branch; everyone minds a week of invisible work heading the wrong way.
